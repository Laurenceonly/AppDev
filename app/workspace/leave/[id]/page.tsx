import Link from 'next/link';
import { notFound } from 'next/navigation';
import { deleteLeave, reviewLeave } from '@/app/actions';
import { Submit } from '@/components/submit';
import { Notice, PageHeading, Status, type PageQuery } from '@/components/ui';
import { dateLabel, leaveDays } from '@/lib/leave';
import { session } from '@/lib/supabase';

export const metadata = { title: 'Leave request' };

export default async function LeaveDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: PageQuery }) {
  const { db, profile } = await session();
  const { id } = await params;
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) notFound();
  const { data: entry, error } = await db.from('leave_requests').select('*').eq('id', id).maybeSingle();
  if (error) throw new Error('Request could not be loaded');
  if (!entry) notFound();
  const own = entry.employee_id === profile.id;
  const pending = entry.status === 'pending';
  const { data: person, error: personError } = await db.from('profiles').select('display_name').eq('id', entry.employee_id).single();
  if (personError) throw new Error('Requester could not be loaded');
  const days = leaveDays(entry.start_date, entry.end_date);
  return <>
    <Link className="back-link" href={own ? '/workspace/leave' : '/workspace/review'}>{own ? 'My leave' : 'Leave review'}</Link>
    <PageHeading title={`${entry.leave_type} leave`} description={`Requested by ${person.display_name} on ${dateLabel(entry.created_at)}.`} action={<Status value={entry.status} />} />
    <Notice query={await searchParams} />
    <section className="sheet form-sheet">
      <dl className="details"><div><dt>Start date</dt><dd>{dateLabel(entry.start_date)}</dd></div><div><dt>End date</dt><dd>{dateLabel(entry.end_date)}</dd></div>
        <div><dt>Duration</dt><dd>{days} calendar {days === 1 ? 'day' : 'days'}</dd></div>
        {entry.reviewed_at && <div><dt>Decision date</dt><dd>{dateLabel(entry.reviewed_at)}</dd></div>}
        <div className="wide"><dt>Reason</dt><dd className="preserve-lines">{entry.reason}</dd></div></dl>
      {pending && own && <div className="form-footer spread"><form action={deleteLeave}><input type="hidden" name="id" value={entry.id} />
        <Submit label="Delete request" className="button danger" confirm="Delete this pending leave request?" /></form>
        <Link className="button primary" href={`/workspace/leave/${id}/edit`}>Edit request</Link></div>}
      {pending && !own && profile.role === 'hr' && <div className="form-footer">
        {(['declined', 'approved'] as const).map((decision) => <form key={decision} action={reviewLeave}>
          <input type="hidden" name="id" value={entry.id} /><input type="hidden" name="decision" value={decision} />
          <Submit label={decision === 'approved' ? 'Approve request' : 'Decline request'} className={`button ${decision === 'approved' ? 'primary' : 'danger'}`}
            confirm={decision === 'approved' ? 'Approve this leave request?' : 'Decline this leave request?'} /></form>)}
      </div>}
    </section>
  </>;
}
