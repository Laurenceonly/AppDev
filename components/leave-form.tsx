'use client';

import Link from 'next/link';
import { Fragment, useActionState, useId } from 'react';
import { saveLeave } from '@/app/actions';
import { leaveTypes, type LeaveRequest } from '@/lib/leave';
import { Submit } from './submit';

export function LeaveForm({ entry }: { entry?: Pick<LeaveRequest, 'id' | 'leave_type' | 'start_date' | 'end_date' | 'reason'> }) {
  const [state, formAction] = useActionState(saveLeave, null);
  const fields = state?.fields ?? entry;
  const dateError = state?.error === 'date-order';
  const dateErrorId = useId();
  const reasonId = useId();
  const reasonHintId = useId();
  return <form className="sheet form-stack form-sheet" action={formAction}>
    {entry && <input type="hidden" name="id" value={entry.id} />}
    {state?.error === 'invalid-leave' && <p className="notice error" role="alert">Choose a leave type, enter valid dates, and give a reason of 3 to 1,000 characters.</p>}
    {state?.error === 'save' && <p className="notice error" role="alert">The changes could not be saved. Check your details and try again.</p>}
    <Fragment key={state?.attempt ?? 0}>
      <label>Leave type<select name="leave_type" defaultValue={fields?.leave_type ?? ''} required>
        <option value="" disabled>Choose a leave type</option>{leaveTypes.map((type) => <option key={type}>{type}</option>)}
      </select></label>
      <div className="field-grid">
        <label>Start date<input name="start_date" type="date" defaultValue={fields?.start_date} required /></label>
        <div className="field">
          <label>End date<input name="end_date" type="date" defaultValue={fields?.end_date}
            aria-invalid={dateError || undefined} aria-describedby={dateError ? dateErrorId : undefined} required /></label>
          {dateError && <p id={dateErrorId} className="field-error" role="alert">Enter an end date on or after the start date.</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor={reasonId}>Reason</label>
        <textarea id={reasonId} name="reason" defaultValue={fields?.reason} minLength={3} maxLength={1000} rows={5} aria-describedby={reasonHintId} required />
        <span className="field-hint" id={reasonHintId}>Share only the details HR needs to review your request.</span>
      </div>
    </Fragment>
    <div className="form-footer"><Link className="button secondary" href={entry ? `/workspace/leave/${entry.id}` : '/workspace/leave'}>Cancel</Link>
      <Submit label={entry ? 'Save changes' : 'Submit request'} pendingLabel={entry ? 'Saving…' : 'Submitting…'} confirm={entry ? 'Save changes to this leave request?' : 'Submit this leave request?'} /></div>
  </form>;
}
