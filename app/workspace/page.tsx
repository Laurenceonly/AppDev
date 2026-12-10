import Link from 'next/link';
import { Empty, LeaveList, Notice, PageHeading, RequestLeaveLink, type PageQuery } from '@/components/ui';
import { leaveListFields } from '@/lib/leave';
import { session } from '@/lib/supabase';

export const metadata = { title: 'Overview' };

export default async function Overview({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await session();
  if (profile.role === 'hr') {
    const [pending, staff, departments, queue, profiles] = await Promise.all([
      db.from('leave_requests').select('id', { count: 'exact', head: true }).eq('status', 'pending').neq('employee_id', profile.id),
      db.from('profiles').select('id', { count: 'exact', head: true }),
      db.from('departments').select('id', { count: 'exact', head: true }),
      db.from('leave_requests').select(leaveListFields).eq('status', 'pending').neq('employee_id', profile.id).order('created_at', { ascending: true }).limit(5),
      db.from('profiles').select('id, display_name'),
    ]);
    if (pending.error || staff.error || departments.error || queue.error || profiles.error) throw new Error('Overview could not be loaded');
    const names = new Map(profiles.data.map((person) => [person.id, person.display_name]));
    const stats = [{ label: 'Awaiting review', value: pending.count }, { label: 'Staff members', value: staff.count }, { label: 'Departments', value: departments.count }];
    return <>
      <PageHeading title="Overview" description={`Welcome, ${profile.display_name}. Here’s your people workspace.`} action={<Link className="button primary" href="/workspace/review">Review requests</Link>} />
      <dl className="summary" aria-label="People workspace summary">{stats.map(({ label, value }) => <div key={label} className="stat"><dt>{label}</dt><dd>{value ?? 0}</dd></div>)}</dl>
      <section className="sheet"><div className="sheet-heading"><div><h2>Awaiting review</h2><p className="overview-subtitle">The oldest pending requests appear first.</p></div><Link href="/workspace/review">View review queue</Link></div>
        {queue.data.length ? <LeaveList entries={queue.data} names={names} /> : <Empty heading="h3" title="You’re all caught up" description="New staff leave requests will appear here when they need your review." />}
      </section>
      <div className="overview-links"><Link href="/workspace/directory">Staff directory <span>View and manage assignments →</span></Link><Link href="/workspace/departments">Departments <span>Manage your organization’s departments →</span></Link></div>
    </>;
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
