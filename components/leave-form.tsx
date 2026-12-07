import Link from 'next/link';
import { saveLeave } from '@/app/actions';
import { leaveTypes, type LeaveRequest } from '@/lib/leave';
import { Submit } from './submit';

export function LeaveForm({ entry }: { entry?: LeaveRequest }) {
  return <form className="sheet form-stack form-sheet" action={saveLeave}>
    {entry && <input type="hidden" name="id" value={entry.id} />}
    <label>Leave type<select name="leave_type" defaultValue={entry?.leave_type ?? ''} required>
      <option value="" disabled>Choose a leave type</option>{leaveTypes.map((type) => <option key={type}>{type}</option>)}
    </select></label>
    <div className="field-grid">
      <label>Start date<input name="start_date" type="date" defaultValue={entry?.start_date} required /></label>
      <label>End date<input name="end_date" type="date" defaultValue={entry?.end_date} required /></label>
    </div>
    <label>Reason<textarea name="reason" defaultValue={entry?.reason} minLength={3} maxLength={1000} rows={5} required />
      <span className="field-hint">Share only the details HR needs to review your request.</span></label>
    <div className="form-footer"><Link className="button secondary" href={entry ? `/workspace/leave/${entry.id}` : '/workspace/leave'}>Cancel</Link>
      <Submit label={entry ? 'Save changes' : 'Submit request'} /></div>
  </form>;
}
