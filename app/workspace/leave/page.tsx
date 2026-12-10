import { LeavePreview } from '@/components/leave-details';
import { Empty, LeaveFilters, LeaveList, Notice, PageHeading, RequestLeaveLink, type PageQuery } from '@/components/ui';
import { leaveListFields, leaveStatuses } from '@/lib/leave';
import { session } from '@/lib/supabase';

export const metadata = { title: 'My leave' };

export default async function MyLeave({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await session();
  const query = await searchParams;
  const current = leaveStatuses.find((status) => query.status === status);
  let request = db.from('leave_requests').select(leaveListFields).eq('employee_id', profile.id).order('created_at', { ascending: false });
  if (current) request = request.eq('status', current);
  const { data, error } = await request;
  if (error) throw new Error('Requests could not be loaded');
  const selected = data.find((entry) => entry.id === query.request) ?? data[0];
  return <>
    <PageHeading title="My leave" description="Track decisions and edit requests that are still pending." action={<RequestLeaveLink />} />
    <Notice query={query} />
    <div className={selected ? 'request-workbench' : undefined}>
      <section className="sheet" aria-label="Leave requests">
        <LeaveFilters path="/workspace/leave" current={current} includeAll />
        {selected ? <LeaveList entries={data} selection={{ path: '/workspace/leave', id: selected.id, status: current }} />
          : <Empty title={current ? `No ${current} requests` : 'No leave requests'}
            description={current ? 'Choose another status to see more requests.' : 'Create a request when you need time away.'} />}
      </section>
      {selected && <LeavePreview id={selected.id} requester={profile.display_name} />}
    </div>
  </>;
}
