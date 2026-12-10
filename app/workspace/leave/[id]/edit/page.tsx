import { notFound, redirect } from 'next/navigation';
import { LeaveForm } from '@/components/leave-form';
import { Notice, PageHeading, type PageQuery } from '@/components/ui';
import { session } from '@/lib/supabase';

export const metadata = { title: 'Edit leave request' };

export default async function EditLeave({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: PageQuery }) {
  const { db, profile } = await session();
  const { id } = await params;
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) notFound();
  const { data: entry, error } = await db.from('leave_requests')
    .select('id, leave_type, start_date, end_date, reason, status')
    .eq('id', id).eq('employee_id', profile.id).maybeSingle();
  if (error) throw new Error('Request could not be loaded');
  if (!entry) notFound();
  if (entry.status !== 'pending') redirect(`/workspace/leave/${entry.id}?error=changed`);
  return <><Link className="back-link" href={`/workspace/leave/${entry.id}`}>Request details</Link>
    <PageHeading title="Edit leave request" description="Update the request before HR makes a decision." />
    <Notice query={await searchParams} /><LeaveForm entry={entry} /></>;
}
import Link from 'next/link';
