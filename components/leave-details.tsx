import Link from 'next/link';
import { deleteLeave, reviewLeave } from '@/app/actions';
import { dateLabel, leaveDays, type LeaveRequest } from '@/lib/leave';
import { session } from '@/lib/supabase';
import { Submit } from './submit';
import { Status } from './ui';

export function LeaveDetails({ entry, requester, own, canReview, preview = false }: {
  entry: LeaveRequest;
  requester: string;
  own: boolean;
  canReview: boolean;
  preview?: boolean;
}) {
  const days = leaveDays(entry.start_date, entry.end_date);
  return <section className={`sheet form-sheet request-details${preview ? ' request-preview' : ''}`} aria-labelledby="request-details-title">
    <header className="request-details-heading">
      <div>
        <h2 id="request-details-title">{preview ? `${entry.leave_type} leave` : 'Request details'}</h2>
        {preview && <p>Requested by {requester} on {dateLabel(entry.created_at)}</p>}
      </div>
      {entry.status === 'pending' && <Status value={entry.status} />}
    </header>
    <dl className="details request-schedule" aria-label="Leave schedule">
      <div><dt>Start date</dt><dd>{dateLabel(entry.start_date)}</dd></div>
      <div><dt>End date</dt><dd>{dateLabel(entry.end_date)}</dd></div>
      <div><dt>Duration</dt><dd>{days} calendar {days === 1 ? 'day' : 'days'}</dd></div>
    </dl>
    <section className="request-reason">
      <h3>Reason for leave</h3>
      <p className="preserve-lines">{entry.reason}</p>
    </section>
    {entry.status !== 'pending' && <div className="decision-summary">
      <div><h3>Decision</h3>{entry.reviewed_at && <p>{dateLabel(entry.reviewed_at)}</p>}</div>
      <Status value={entry.status} />
    </div>}
    {entry.status === 'pending' && own && <div className="form-footer spread">
      <form action={deleteLeave}><input type="hidden" name="id" value={entry.id} />
        <Submit label="Delete request" className="button danger" confirm="Delete this pending leave request?" />
      </form>
      <Link className="button primary" href={`/workspace/leave/${entry.id}/edit`}>Edit request</Link>
    </div>}
    {entry.status === 'pending' && canReview && <div className="form-footer">
      {(['declined', 'approved'] as const).map((decision) => {
        const label = decision === 'approved' ? 'Approve' : 'Decline';
        return <form key={decision} action={reviewLeave}>
          <input type="hidden" name="id" value={entry.id} />
          <input type="hidden" name="decision" value={decision} />
          {preview && <input type="hidden" name="return_to_queue" value="true" />}
          <Submit label={`${label} request`} className={`button ${decision === 'approved' ? 'primary' : 'danger'}`}
            confirm={`${label} this leave request?`} />
        </form>;
      })}
    </div>}
  </section>;
}

export async function LeavePreview({ id, requester }: { id: string; requester: string }) {
  const { db, profile } = await session();
  const { data: entry, error } = await db.from('leave_requests').select('*').eq('id', id).maybeSingle();
  if (error) throw new Error('Request could not be loaded');
  if (!entry) return <div className="sheet form-sheet request-preview" role="status">This request is no longer available.</div>;
  const own = entry.employee_id === profile.id;
  return <LeaveDetails key={entry.id} entry={entry} requester={requester} own={own} canReview={!own && profile.role === 'hr'} preview />;
}
