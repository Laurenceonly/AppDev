'use server';

import { redirect } from 'next/navigation';
import { database, hrSession, session } from '@/lib/supabase';
import { leaveTypes, type LeaveFormState } from '@/lib/leave';

const leavePath = '/workspace/leave';
const departmentPath = '/workspace/departments';
const profilePath = '/workspace/profile';
const directoryPath = '/workspace/directory';
const reviewPath = '/workspace/review';

export type FormFeedback<Fields> = { attempt: number; fields: Fields; error: string };
export type AuthFields = { email: string; displayName: string };
export type NameFields = { name: string };
export type AssignmentFields = { departmentId: string; jobTitle: string };

function invalidForm<Fields>(previous: FormFeedback<Fields> | null, fields: Fields, error: string): FormFeedback<Fields> {
  return { attempt: (previous?.attempt ?? 0) + 1, fields, error };
}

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

export async function signIn(previous: FormFeedback<AuthFields> | null, data: FormData) {
  const db = await database();
  const email = input(data, 'email');
  const { error } = await db.auth.signInWithPassword({ email, password: String(data.get('password') ?? '') });
  if (error) return invalidForm(previous, { email, displayName: '' }, error.code === 'email_not_confirmed' ? 'unconfirmed' : 'login');
  redirect('/workspace');
}

export async function signUp(previous: FormFeedback<AuthFields> | null, data: FormData) {
  const db = await database();
  const displayName = input(data, 'display_name');
  const email = input(data, 'email');
  const fields = { email, displayName };
  const password = String(data.get('password') ?? '');
  if (!validLength(displayName, 2, 80) || !validLength(password, 8, 72) || !email.includes('@')) {
    return invalidForm(previous, fields, 'invalid');
  }
  const { data: registration, error } = await db.auth.signUp({ email, password, options: { data: { display_name: displayName } } });
  if (error) return invalidForm(previous, fields, 'signup');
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
  if (input(data, 'return_to_queue') === 'true') {
    if (error) redirect(`${reviewPath}?error=review&request=${id}`);
    redirect(`${reviewPath}?status=${decision}&request=${id}&ok=${decision}`);
  }
  if (error) result(`${leavePath}/${id}`, 'error', 'review');
  result(`${leavePath}/${id}`, 'ok', decision);
}

export async function saveDepartment(previous: FormFeedback<NameFields> | null, data: FormData) {
  const { db } = await hrSession();
  const id = input(data, 'id');
  const name = input(data, 'name');
  if (!validLength(name, 2, 70) || (id && !uuid(id))) return invalidForm(previous, { name }, 'invalid-department');
  const query = id ? db.from('departments').update({ name }).eq('id', id) : db.from('departments').insert({ name });
  const { data: saved, error } = await query.select('id').maybeSingle();
  if (error?.code === '23505') return invalidForm(previous, { name }, 'duplicate');
  if (error || !saved) return invalidForm(previous, { name }, 'save');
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

export async function saveProfile(previous: FormFeedback<NameFields> | null, data: FormData) {
  const { db } = await session();
  const name = input(data, 'display_name');
  if (!validLength(name, 2, 80)) return invalidForm(previous, { name }, 'invalid-name');
  const { error } = await db.rpc('rename_my_profile', { new_name: name });
  if (error) return invalidForm(previous, { name }, 'save');
  result(profilePath, 'ok', 'profile-updated');
}

export async function changePassword(previous: FormFeedback<Record<string, never>> | null, data: FormData) {
  const { db, email } = await session();
  const current = String(data.get('current_password') ?? '');
  const next = String(data.get('new_password') ?? '');
  const confirmation = String(data.get('confirm_password') ?? '');
  if (!validLength(next, 8, 72) || next !== confirmation || !current || !email) return invalidForm(previous, {}, 'password-invalid');
  const { error: signInError } = await db.auth.signInWithPassword({ email, password: current });
  if (signInError) return invalidForm(previous, {}, 'password-current');
  const { error } = await db.auth.updateUser({ password: next });
  if (error) return invalidForm(previous, {}, 'password-save');
  result(profilePath, 'ok', 'password-updated');
}

export async function assignStaff(previous: FormFeedback<AssignmentFields> | null, data: FormData) {
  const { db, profile } = await hrSession();
  const id = input(data, 'id');
  const departmentId = input(data, 'department_id');
  const jobTitle = input(data, 'job_title');
  const fields = { departmentId, jobTitle };
  if (!uuid(id) || id === profile.id || (departmentId && !uuid(departmentId)) || (jobTitle && !validLength(jobTitle, 2, 80))) {
    return invalidForm(previous, fields, 'assignment');
  }
  const { data: saved, error } = await db.from('profiles').update({ department_id: departmentId || null, job_title: jobTitle || null })
    .eq('id', id).select('id').maybeSingle();
  if (error || !saved) return invalidForm(previous, fields, 'save');
  result(directoryPath, 'ok', 'assignment-updated');
}
