import { LeavePreview } from '@/components/leave-details';
import { Empty, LeaveFilters, LeaveList, Notice, PageHeading, type PageQuery } from '@/components/ui';
import { leaveListFields, leaveStatuses, leaveTypes } from '@/lib/leave';
import { RecordFilters } from '@/components/record-filters';
import { hrSession } from '@/lib/supabase';

export const metadata = { title: 'Leave review' };

export default async function Review({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await hrSession();
  const query = await searchParams;
  const current = leaveStatuses.find((status) => query.status === status) ?? 'pending';
  const search = typeof query.q === 'string' ? query.q.trim().slice(0, 100) : '';
  const type = leaveTypes.find((value) => value === query.filter) ?? '';
  const filters = { ...(search && { q: search }), ...(type && { filter: type }) };
  const [requests, profiles] = await Promise.all([
    db.from('leave_requests').select(leaveListFields).eq('status', current).neq('employee_id', profile.id).order('created_at', { ascending: current === 'pending' }),
    db.from('profiles').select('id, display_name'),
  ]);
  if (requests.error || profiles.error) throw new Error('Review queue could not be loaded');
  const names = new Map(profiles.data.map((person) => [person.id, person.display_name]));
  const visible = requests.data.filter((entry) => (!type || entry.leave_type === type) && (!search || `${names.get(entry.employee_id) ?? ''} ${entry.leave_type} ${entry.start_date} ${entry.end_date}`.toLowerCase().includes(search.toLowerCase())));
  const selected = visible.find((entry) => entry.id === query.request) ?? visible[0];
  return <><PageHeading title="Leave review" description="Review staff requests and look up recent decisions." />
    <Notice query={query} />
    <RecordFilters path="/workspace/review" search={search} status={current} selected={type} label="Leave type" options={leaveTypes.map((value) => ({ value, label: value }))} />
    <p className="results-count">{visible.length} {visible.length === 1 ? 'request' : 'requests'} shown</p>
    <div className={selected ? 'request-workbench' : undefined}>
      <section className="sheet" aria-label="Review queue"><LeaveFilters path="/workspace/review" current={current} filters={filters} />
        {selected ? <LeaveList entries={visible} names={names} selection={{ path: '/workspace/review', id: selected.id, status: current, filters }} />
          : <Empty title={`No ${current} requests`} description={search || type ? 'Try changing or clearing your filters.' : current === 'pending' ? 'New staff requests will appear here.' : 'Decisions will appear here.'} />}
      </section>
      {selected && <LeavePreview id={selected.id} requester={names.get(selected.employee_id) ?? 'Staff member'} />}
    </div>
  </>;
}
