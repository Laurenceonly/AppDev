import Link from 'next/link';
import type { ReactNode } from 'react';
import { BadgeCheck, CalendarDays, Clock3, Layers3, XCircle } from 'lucide-react';
import { dateLabel, leaveDays, type LeaveRequest, type LeaveStatus } from '@/lib/leave';

const errors: Record<string, string> = {
  setup: 'Connect a Supabase project to enable accounts and records.',
  profile: 'Your staff profile could not be loaded. Ask your workspace administrator to check your account.',
  login: 'The email or password was incorrect, or sign-in is temporarily unavailable.',
  unconfirmed: 'Confirm your email address before signing in.',
  confirmation: 'This confirmation link is invalid or expired.',
  invalid: 'Enter a name, a valid email, and a password between 8 and 72 characters.',
  signup: 'The account could not be created. Check your details and try again.',
  logout: 'Sign-out did not finish. Try again.',
  changed: 'This pending request is no longer available to change.',
  'invalid-leave': 'Choose a leave type, enter valid dates in order, and give a reason of 3 to 1,000 characters.',
  save: 'The changes could not be saved. Check your details and try again.',
  review: 'This request could not be reviewed. It may already be decided or belong to your account.',
  'invalid-department': 'Enter a department name between 2 and 70 characters.',
  duplicate: 'A department with that name already exists.',
  delete: 'This record could not be deleted.',
  'department-in-use': 'Reassign staff before deleting this department.',
  'invalid-name': 'Enter a display name between 2 and 80 characters.',
  assignment: 'Choose a department and enter a job title between 2 and 80 characters, or leave the title blank.',
};

const successes: Record<string, string> = {
  confirmation: 'Check your inbox for a link to confirm your account.',
  updated: 'Leave request updated.', submitted: 'Leave request submitted.', deleted: 'Leave request deleted.',
  approved: 'Leave request approved.', declined: 'Leave request declined.',
  'department-added': 'Department added.', 'department-updated': 'Department renamed.', 'department-deleted': 'Department deleted.',
  'profile-updated': 'Profile updated.', 'assignment-updated': 'Staff assignment updated.',
};

export type PageQuery = Promise<Record<string, string | string[] | undefined>>;

export function Notice({ query }: { query: Awaited<PageQuery> }) {
  const error = typeof query.error === 'string' && Object.hasOwn(errors, query.error) ? errors[query.error] : null;
  const success = typeof query.ok === 'string' && Object.hasOwn(successes, query.ok) ? successes[query.ok] : null;
  if (error) return <p className="notice error" role="alert">{error}</p>;
  if (success) return <p className="notice success" role="status">{success}</p>;
  return null;
}

export function Brand() {
  return <span className="brand"><span className="brand-mark"><Layers3 size={20} aria-hidden="true" /></span>StaffDesk</span>;
}

export function PageHeading({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <header className="page-heading"><div><h1>{title}</h1><p>{description}</p></div>{action}</header>;
}

const statusIcons = { pending: Clock3, approved: BadgeCheck, declined: XCircle };

export function Status({ value }: { value: LeaveStatus }) {
  const Icon = statusIcons[value];
  return <span className={`status ${value}`}><Icon size={14} aria-hidden="true" />{value}</span>;
}

export function Empty({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="empty"><span className="empty-icon"><CalendarDays size={22} aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>{action}</div>;
}

export function LeaveList({ entries, names }: { entries: LeaveRequest[]; names?: Map<string, string> }) {
  return <ul className="leave-list">{entries.map((entry) => (
    <li key={entry.id}>
      <Link href={`/workspace/leave/${entry.id}`} className="leave-row">
        <span className="row-icon"><CalendarDays size={18} aria-hidden="true" /></span>
        <span className="row-title"><strong>{names ? names.get(entry.employee_id) ?? 'Staff member' : entry.leave_type}</strong>
          <span>{names ? `${entry.leave_type} · ` : ''}{dateLabel(entry.start_date)}{entry.start_date !== entry.end_date && ` to ${dateLabel(entry.end_date)}`}</span></span>
        <span className="row-duration">{leaveDays(entry.start_date, entry.end_date)} {entry.start_date === entry.end_date ? 'day' : 'days'}</span>
        <Status value={entry.status} />
      </Link>
    </li>
  ))}</ul>;
}
