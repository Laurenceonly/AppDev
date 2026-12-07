import Link from 'next/link';
import { Empty, LeaveList, Notice, PageHeading, type PageQuery } from '@/components/ui';
import { leaveStatuses } from '@/lib/leave';
import { hrSession } from '@/lib/supabase';

export const metadata = { title: 'Leave review' };

export default async function Review({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await hrSession();
  const query = await searchParams;
  const current = leaveStatuses.find((status) => query.status === status) ?? 'pending';
  const [requests, profiles] = await Promise.all([
    db.from('leave_requests').select('*').eq('status', current).neq('employee_id', profile.id).order('created_at', { ascending: current === 'pending' }),
    db.from('profiles').select('id, display_name'),
  ]);
  if (requests.error || profiles.error) throw new Error('Review queue could not be loaded');
  const names = new Map(profiles.data.map((person) => [person.id, person.display_name]));
  return <><PageHeading title="Leave review" description="Review staff requests and look up recent decisions." />
    <Notice query={query} />
    <section className="sheet" aria-label="Review queue"><nav className="filters" aria-label="Filter the review queue">
      {leaveStatuses.map((status) => <Link key={status} href={`/workspace/review?status=${status}`} aria-current={current === status ? 'page' : undefined}>{status}</Link>)}
    </nav>{requests.data.length ? <LeaveList entries={requests.data} names={names} /> : <Empty title={`No ${current} requests`}
      description={current === 'pending' ? 'New requests from other staff members will appear here.' : 'Decisions will appear here.'} />}</section>
  </>;
}
