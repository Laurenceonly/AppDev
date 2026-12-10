import { LeavePreview } from '@/components/leave-details';
import { Empty, LeaveFilters, LeaveList, Notice, PageHeading, RequestLeaveLink, type PageQuery } from '@/components/ui';
import { leaveListFields, leaveStatuses, leaveTypes } from '@/lib/leave';
import { RecordFilters } from '@/components/record-filters';
import { session } from '@/lib/supabase';

export const metadata = { title: 'My leave' };

export default async function MyLeave({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await session();
  const query = await searchParams;
  const current = leaveStatuses.find((status) => query.status === status);
  const search = typeof query.q === 'string' ? query.q.trim().slice(0, 100) : '';
  const type = leaveTypes.find((value) => value === query.filter) ?? '';
  const filters = { ...(search && { q: search }), ...(type && { filter: type }) };
  let request = db.from('leave_requests').select(leaveListFields).eq('employee_id', profile.id).order('created_at', { ascending: false });
  if (current) request = request.eq('status', current);
  const { data, error } = await request;
  if (error) throw new Error('Requests could not be loaded');
  const visible = data.filter((entry) => (!type || entry.leave_type === type) && (!search || `${entry.leave_type} ${entry.start_date} ${entry.end_date}`.toLowerCase().includes(search.toLowerCase())));
  const selected = visible.find((entry) => entry.id === query.request) ?? visible[0];
  return <>
    <PageHeading title="My leave" description="Track decisions and edit requests that are still pending." action={<RequestLeaveLink />} />
    <Notice query={query} />
    <RecordFilters path="/workspace/leave" search={search} status={current} selected={type} label="Leave type" options={leaveTypes.map((value) => ({ value, label: value }))} />
    <p className="results-count">{visible.length} {visible.length === 1 ? 'request' : 'requests'} shown</p>
    <div className={selected ? 'request-workbench' : undefined}>
      <section className="sheet" aria-label="Leave requests">
        <LeaveFilters path="/workspace/leave" current={current} includeAll filters={filters} />
        {selected ? <LeaveList entries={visible} selection={{ path: '/workspace/leave', id: selected.id, status: current, filters }} />
          : <Empty title={current ? `No ${current} requests` : 'No leave requests'}
            description={search || type ? 'Try changing or clearing your filters.' : current ? 'Choose another status to see more requests.' : 'Create a request when you need time away.'} />}
      </section>
      {selected && <LeavePreview id={selected.id} requester={profile.display_name} />}
    </div>
  </>;
}
