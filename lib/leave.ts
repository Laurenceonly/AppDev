export const leaveTypes = ['Vacation', 'Sick', 'Personal', 'Other'] as const;
export const leaveStatuses = ['pending', 'approved', 'declined'] as const;

export type LeaveStatus = (typeof leaveStatuses)[number];
export const leaveStatusLabels: Record<LeaveStatus, string> = { pending: 'Pending', approved: 'Approved', declined: 'Declined' };
export const leaveListFields = 'id, employee_id, leave_type, start_date, end_date, status';
export type LeaveFormState = {
  attempt: number;
  fields: { leave_type: string; start_date: string; end_date: string; reason: string };
  error: 'date-order' | 'invalid-leave' | 'save';
};
export type LeaveRequest = {
  id: string;
  employee_id: string;
  leave_type: string;
  start_date: string;
  end_date: string;
  reason: string;
  status: LeaveStatus;
  reviewed_at: string | null;
  created_at: string;
};

export type LeaveListEntry = Pick<LeaveRequest, 'id' | 'employee_id' | 'leave_type' | 'start_date' | 'end_date' | 'status'>;

const date = new Intl.DateTimeFormat('en-PH', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export function dateLabel(value: string) {
  return date.format(new Date(value));
}

export function leaveDays(start: string, end: string) {
  return (Date.parse(end) - Date.parse(start)) / 86_400_000 + 1;
}
