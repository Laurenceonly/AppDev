import Link from 'next/link';
import { Empty, LeaveList, Notice, PageHeading, RequestLeaveLink, type PageQuery } from '@/components/ui';
import { leaveListFields } from '@/lib/leave';
import { session } from '@/lib/supabase';

export const metadata = { title: 'Overview' };

export default async function Overview({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await session();
  if (profile.role === 'hr') {
    return <PageHeading title="Overview" description="Review staff leave requests and manage your people workspace."
      action={<Link className="button primary" href="/workspace/review">Review staff requests</Link>} />;
  }
  const own = () => db.from('leave_requests').select('id', { count: 'exact', head: true }).eq('employee_id', profile.id);
  const [total, pending, approved, recent] = await Promise.all([
    own(), own().eq('status', 'pending'), own().eq('status', 'approved'),
    db.from('leave_requests').select(leaveListFields).eq('employee_id', profile.id).order('created_at', { ascending: false }).limit(5),
  ]);
  if (total.error || pending.error || approved.error || recent.error) throw new Error('Overview could not be loaded');
  const stats = [
    { label: 'Total requests', value: total.count },
    { label: 'Pending review', value: pending.count },
    { label: 'Approved', value: approved.count },
  ];
  return <>
    <PageHeading title="Overview" description={`Welcome, ${profile.display_name}.`} action={<RequestLeaveLink />} />
    <Notice query={await searchParams} />
    <dl className="summary" aria-label="Your leave summary">{stats.map(({ label, value }) => (
      <div key={label} className="stat"><dt>{label}</dt><dd>{value ?? 0}</dd></div>
    ))}</dl>
    <section className="sheet"><div className="sheet-heading"><h2>Recent requests</h2><Link href="/workspace/leave">View all</Link></div>
      {recent.data.length ? <LeaveList entries={recent.data} /> : <Empty heading="h3" title="No requests yet" description="Use Request leave to submit your first request." />}
    </section>
  </>;
}
