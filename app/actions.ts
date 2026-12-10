'use server';

import { redirect } from 'next/navigation';
import { database, hrSession, session } from '@/lib/supabase';
import { leaveTypes, type LeaveFormState } from '@/lib/leave';

const leavePath = '/workspace/leave';
const departmentPath = '/workspace/departments';
const profilePath = '/workspace/profile';
const directoryPath = '/workspace/directory';
const reviewPath = '/workspace/review';

function result(path: string, kind: 'error' | 'ok', message: string): never {
  redirect(`${path}?${new URLSearchParams({ [kind]: message })}`);
}

function input(data: FormData, name: string) {
  return String(data.get(name) ?? '').trim();
}

function validLength(value: string, min: number, max: number) {
  return value.length >= min && value.length <= max;
}

function uuid(value: string) {
  return /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value);
}

function validDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value))
    && new Date(value).toISOString().slice(0, 10) === value;
}

export async function signIn(data: FormData) {
  const db = await database();
  const { error } = await db.auth.signInWithPassword({ email: input(data, 'email'), password: String(data.get('password') ?? '') });
  if (error) result('/login', 'error', error.code === 'email_not_confirmed' ? 'unconfirmed' : 'login');
  redirect('/workspace');
}

export async function signUp(data: FormData) {
  const db = await database();
  const displayName = input(data, 'display_name');
  const email = input(data, 'email');
  const password = String(data.get('password') ?? '');
  if (!validLength(displayName, 2, 80) || !validLength(password, 8, 72) || !email.includes('@')) {
    result('/signup', 'error', 'invalid');
  }
  const { data: registration, error } = await db.auth.signUp({ email, password, options: { data: { display_name: displayName } } });
  if (error) result('/signup', 'error', 'signup');
  if (registration.session) redirect('/workspace');
  result('/login', 'ok', 'confirmation');
}

export async function signOut() {
  const db = await database();
  const { error } = await db.auth.signOut({ scope: 'local' });
  if (error) result('/workspace', 'error', 'logout');
  redirect('/login');
}

export async function saveLeave(previous: LeaveFormState | null, data: FormData): Promise<LeaveFormState> {
  const { db, profile } = await session();
  const id = input(data, 'id');
  const leave_type = input(data, 'leave_type');
  const start_date = input(data, 'start_date');
  const end_date = input(data, 'end_date');
  const reason = String(data.get('reason') ?? '');
  if (id && !uuid(id)) result(leavePath, 'error', 'changed');
  const fields = { leave_type, start_date, end_date, reason };
  const failure = (error: LeaveFormState['error']): LeaveFormState => ({
    attempt: (previous?.attempt ?? 0) + 1,
    fields,
    error,
  });
  if (!validDate(start_date) || !validDate(end_date)) return failure('invalid-leave');
  if (end_date < start_date) return failure('date-order');
  if (!leaveTypes.some((type) => type === leave_type) || !validLength(reason.trim(), 3, 1000)) {
    return failure('invalid-leave');
  }

  const values = { ...fields, reason: reason.trim() };
  const query = id ? db.from('leave_requests').update(values).eq('id', id).eq('employee_id', profile.id).eq('status', 'pending')
    : db.from('leave_requests').insert(values);
  const { data: saved, error } = await query.select('id').maybeSingle();
  if (error) return failure('save');
  if (!saved) result(leavePath, 'error', 'changed');
  result(`${leavePath}/${saved.id}`, 'ok', id ? 'updated' : 'submitted');
}

export async function deleteLeave(data: FormData) {
  const { db, profile } = await session();
  const id = input(data, 'id');
  if (!uuid(id)) result(leavePath, 'error', 'changed');
  const { data: deleted, error } = await db.from('leave_requests').delete().eq('id', id)
    .eq('employee_id', profile.id).eq('status', 'pending').select('id').maybeSingle();
  if (error || !deleted) result(leavePath, 'error', 'changed');
  result(leavePath, 'ok', 'deleted');
}

export async function reviewLeave(data: FormData) {
  const { db } = await hrSession();
  const id = input(data, 'id');
  const decision = input(data, 'decision');
  if (!uuid(id) || !['approved', 'declined'].includes(decision)) result(reviewPath, 'error', 'review');
  const { error } = await db.rpc('review_leave', { request_id: id, decision });
  if (error) result(`${leavePath}/${id}`, 'error', 'review');
  result(`${leavePath}/${id}`, 'ok', decision);
}

export async function saveDepartment(data: FormData) {
  const { db } = await hrSession();
  const id = input(data, 'id');
  const name = input(data, 'name');
  if (!validLength(name, 2, 70) || (id && !uuid(id))) result(departmentPath, 'error', 'invalid-department');
  const query = id ? db.from('departments').update({ name }).eq('id', id) : db.from('departments').insert({ name });
  const { data: saved, error } = await query.select('id').maybeSingle();
  if (error?.code === '23505') result(departmentPath, 'error', 'duplicate');
  if (error || !saved) result(departmentPath, 'error', 'save');
  result(departmentPath, 'ok', id ? 'department-updated' : 'department-added');
}

export async function deleteDepartment(data: FormData) {
  const { db } = await hrSession();
  const id = input(data, 'id');
  if (!uuid(id)) result(departmentPath, 'error', 'delete');
  const { data: deleted, error } = await db.from('departments').delete().eq('id', id).select('id').maybeSingle();
  if (error?.code === '23503') result(departmentPath, 'error', 'department-in-use');
  if (error || !deleted) result(departmentPath, 'error', 'delete');
  result(departmentPath, 'ok', 'department-deleted');
}

export async function saveProfile(data: FormData) {
  const { db } = await session();
  const name = input(data, 'display_name');
  if (!validLength(name, 2, 80)) result(profilePath, 'error', 'invalid-name');
  const { error } = await db.rpc('rename_my_profile', { new_name: name });
  if (error) result(profilePath, 'error', 'save');
  result(profilePath, 'ok', 'profile-updated');
}

export async function assignStaff(data: FormData) {
  const { db } = await hrSession();
  const id = input(data, 'id');
  const departmentId = input(data, 'department_id');
  const jobTitle = input(data, 'job_title');
  if (!uuid(id) || (departmentId && !uuid(departmentId)) || (jobTitle && !validLength(jobTitle, 2, 80))) {
    result(directoryPath, 'error', 'assignment');
  }
  const { data: saved, error } = await db.from('profiles').update({ department_id: departmentId || null, job_title: jobTitle || null })
    .eq('id', id).select('id').maybeSingle();
  if (error || !saved) result(directoryPath, 'error', 'save');
  result(directoryPath, 'ok', 'assignment-updated');
}
