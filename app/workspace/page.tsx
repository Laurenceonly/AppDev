import Link from 'next/link';
import { BadgeCheck, CalendarDays, Clock3, Plus } from 'lucide-react';
import { Empty, LeaveList, Notice, PageHeading, type PageQuery } from '@/components/ui';
import { session } from '@/lib/supabase';

export const metadata = { title: 'Overview' };

export default async function Overview({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await session();
  const own = () => db.from('leave_requests').select('id', { count: 'exact', head: true }).eq('employee_id', profile.id);
  const [total, pending, approved, recent] = await Promise.all([
    own(), own().eq('status', 'pending'), own().eq('status', 'approved'),
    db.from('leave_requests').select('*').eq('employee_id', profile.id).order('created_at', { ascending: false }).limit(5),
  ]);
  if (total.error || pending.error || approved.error || recent.error) throw new Error('Overview could not be loaded');
  const stats = [
    { label: 'Total requests', value: total.count, icon: CalendarDays, className: '' },
    { label: 'Pending review', value: pending.count, icon: Clock3, className: 'amber' },
    { label: 'Approved', value: approved.count, icon: BadgeCheck, className: 'mint' },
  ];
  return <>
    <PageHeading title="Overview" description={`Welcome, ${profile.display_name}. Here’s where your leave requests stand.`}
      action={<Link className="button primary" href="/workspace/leave/new"><Plus size={18} aria-hidden="true" />New request</Link>} />
    <Notice query={await searchParams} />
    <section className="summary" aria-label="Your leave summary">{stats.map(({ label, value, icon: Icon, className }) => (
      <div key={label} className="stat"><span className={`stat-icon ${className}`}><Icon size={20} aria-hidden="true" /></span>
        <div><strong>{value ?? 0}</strong><span>{label}</span></div></div>
    ))}</section>
    <section className="sheet"><div className="sheet-heading"><h2>Recent requests</h2><Link href="/workspace/leave">View all</Link></div>
      {recent.data.length ? <LeaveList entries={recent.data} /> : <Empty title="No requests yet" description="Your submitted leave requests will appear here." />}
    </section>
  </>;
}
