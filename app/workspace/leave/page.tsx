import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Empty, LeaveList, Notice, PageHeading, type PageQuery } from '@/components/ui';
import { leaveStatuses } from '@/lib/leave';
import { session } from '@/lib/supabase';

export const metadata = { title: 'My leave' };

export default async function MyLeave({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await session();
  const query = await searchParams;
  const current = leaveStatuses.find((status) => query.status === status);
  let request = db.from('leave_requests').select('*').eq('employee_id', profile.id).order('created_at', { ascending: false });
  if (current) request = request.eq('status', current);
  const { data, error } = await request;
  if (error) throw new Error('Requests could not be loaded');
  return <>
    <PageHeading title="My leave" description="Track your requests and update those waiting for review."
      action={<Link className="button primary" href="/workspace/leave/new"><Plus size={18} aria-hidden="true" />Request leave</Link>} />
    <Notice query={query} />
    <section className="sheet" aria-label="Leave requests">
      <nav className="filters" aria-label="Filter by status">{(['all', ...leaveStatuses] as const).map((filter) => (
        <Link key={filter} href={filter === 'all' ? '/workspace/leave' : `/workspace/leave?status=${filter}`}
          aria-current={(current ?? 'all') === filter ? 'page' : undefined}>{filter === 'all' ? 'All requests' : filter}</Link>
      ))}</nav>
      {data.length ? <LeaveList entries={data} /> : <Empty title={current ? `No ${current} requests` : 'No leave requests'}
        description={current ? 'Choose another status to see more requests.' : 'Create a request when you need time away.'} />}
    </section>
  </>;
}
