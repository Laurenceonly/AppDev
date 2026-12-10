import { LeavePreview } from '@/components/leave-details';
import { Empty, LeaveFilters, LeaveList, Notice, PageHeading, type PageQuery } from '@/components/ui';
import { leaveListFields, leaveStatuses } from '@/lib/leave';
import { hrSession } from '@/lib/supabase';

export const metadata = { title: 'Leave review' };

export default async function Review({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await hrSession();
  const query = await searchParams;
  const current = leaveStatuses.find((status) => query.status === status) ?? 'pending';
  const [requests, profiles] = await Promise.all([
    db.from('leave_requests').select(leaveListFields).eq('status', current).neq('employee_id', profile.id).order('created_at', { ascending: current === 'pending' }),
    db.from('profiles').select('id, display_name'),
  ]);
  if (requests.error || profiles.error) throw new Error('Review queue could not be loaded');
  const names = new Map(profiles.data.map((person) => [person.id, person.display_name]));
  const selected = requests.data.find((entry) => entry.id === query.request) ?? requests.data[0];
  return <><PageHeading title="Leave review" description="Review staff requests and look up recent decisions." />
    <Notice query={query} />
    <div className={selected ? 'request-workbench' : undefined}>
      <section className="sheet" aria-label="Review queue"><LeaveFilters path="/workspace/review" current={current} />
        {selected ? <LeaveList entries={requests.data} names={names} selection={{ path: '/workspace/review', id: selected.id, status: current }} />
          : <Empty title={`No ${current} requests`} description={current === 'pending' ? 'New staff requests will appear here.' : 'Decisions will appear here.'} />}
      </section>
      {selected && <LeavePreview id={selected.id} requester={names.get(selected.employee_id) ?? 'Staff member'} />}
    </div>
  </>;
}
