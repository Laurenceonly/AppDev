import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChevronDown, ChevronRight, Plus } from 'lucide-react';
import { BrandMark } from '@/components/brand-mark';
import { dateLabel, leaveDays, leaveStatusLabels, leaveStatuses, type LeaveListEntry, type LeaveStatus } from '@/lib/leave';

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
  'password-invalid': 'Enter a new password of 8 to 72 characters and make sure both entries match.',
  'password-current': 'The current password could not be verified. Check it and try again.',
  'password-save': 'The password could not be changed. Try again.',
};

const successes: Record<string, string> = {
  confirmation: 'Check your inbox for a link to confirm your account.',
  updated: 'Leave request updated.', submitted: 'Leave request submitted.', deleted: 'Leave request deleted.',
  approved: 'Leave request approved.', declined: 'Leave request declined.',
  'department-added': 'Department added.', 'department-updated': 'Department renamed.', 'department-deleted': 'Department deleted.',
  'profile-updated': 'Profile updated.', 'assignment-updated': 'Staff assignment updated.',
  'password-updated': 'Password updated.',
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
  return <span className="brand"><BrandMark />StaffDesk</span>;
}

export function PageHeading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <header className="page-heading"><div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</header>;
}

export function RequestLeaveLink() {
  return <Link className="button primary" href="/workspace/leave/new"><Plus size={17} aria-hidden="true" />Request leave</Link>;
}

export function Status({ value }: { value: LeaveStatus }) {
  return <span className={`status ${value}`}>{leaveStatusLabels[value]}</span>;
}

export function Empty({ title, description, heading: Heading = 'h2' }: { title: string; description: string; heading?: 'h2' | 'h3' }) {
  return <div className="empty"><Heading>{title}</Heading><p>{description}</p></div>;
}

export function LeaveFilters({ path, current, includeAll = false, filters = {} }: { path: string; current?: LeaveStatus; includeAll?: boolean; filters?: Record<string, string> }) {
  const statuses = includeAll ? ['all', ...leaveStatuses] as const : leaveStatuses;
  return <nav className="filters" aria-label="Filter by status">{statuses.map((status) => (
    <Link key={status} href={{ pathname: path, query: { ...filters, ...(status === 'all' ? {} : { status }) } }}
      aria-current={(current ?? 'all') === status ? 'page' : undefined}>{status === 'all' ? 'All requests' : leaveStatusLabels[status]}</Link>
  ))}</nav>;
}

export function RecordSummary({ children, action, mobileAction }: { children: ReactNode; action: string; mobileAction?: string }) {
  return <summary>{children}<span className="expand-label">{mobileAction ? <><span className="expand-label-full">{action}</span><span className="expand-label-mobile">{mobileAction}</span></> : action}<ChevronDown size={16} aria-hidden="true" /></span></summary>;
}

export function LeaveList({ entries, names, selection }: {
  entries: LeaveListEntry[];
  names?: Map<string, string>;
  selection?: { path: string; id: string; status?: LeaveStatus; filters?: Record<string, string> };
}) {
  return <>
    <div className="leave-columns" aria-hidden="true">
      <span>{names ? 'Employee' : 'Request'}</span><span>Dates</span><span>Duration</span><span>Status</span>
    </div>
    <ul className="leave-list">{entries.map((entry) => {
      const days = leaveDays(entry.start_date, entry.end_date);
      const content = <>
        <span className="row-title"><strong>{names ? names.get(entry.employee_id) ?? 'Staff member' : entry.leave_type}</strong>
          {names && <span>{entry.leave_type}</span>}</span>
        <span className="row-dates">{dateLabel(entry.start_date)}{entry.start_date !== entry.end_date && ` to ${dateLabel(entry.end_date)}`}</span>
        <span className="row-duration">{days} {days === 1 ? 'day' : 'days'}</span>
        <Status value={entry.status} />
        <ChevronRight className="row-arrow" size={16} aria-hidden="true" />
      </>;
      return <li key={entry.id}>
        <Link href={`/workspace/leave/${entry.id}`} className={selection ? 'leave-row leave-row-page' : 'leave-row'} prefetch={false}>{content}</Link>
        {selection && <Link href={{ pathname: selection.path, query: { ...selection.filters, ...(selection.status && { status: selection.status }), request: entry.id } }}
          className="leave-row leave-row-preview" prefetch={false} scroll={false} aria-current={selection.id === entry.id ? 'true' : undefined}>{content}</Link>}
      </li>;
    })}</ul>
  </>;
}
