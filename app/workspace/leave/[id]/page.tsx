import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LeaveDetails } from '@/components/leave-details';
import { Notice, PageHeading, type PageQuery } from '@/components/ui';
import { dateLabel } from '@/lib/leave';
import { session } from '@/lib/supabase';

export const metadata = { title: 'Leave request' };

export default async function LeaveDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: PageQuery }) {
  const { db, profile } = await session();
  const { id } = await params;
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) notFound();
  const { data: entry, error } = await db.from('leave_requests').select('*').eq('id', id).maybeSingle();
  if (error) throw new Error('Request could not be loaded');
  if (!entry) notFound();
  const own = entry.employee_id === profile.id;
  const { data: person, error: personError } = own
    ? { data: profile, error: null }
    : await db.from('profiles').select('display_name').eq('id', entry.employee_id).single();
  if (personError) throw new Error('Requester could not be loaded');
  return <>
    <Link className="back-link" href={own ? '/workspace/leave' : '/workspace/review'}>{own ? 'My leave' : 'Leave review'}</Link>
    <PageHeading title={`${entry.leave_type} leave`} description={`Requested by ${person.display_name} on ${dateLabel(entry.created_at)}.`} />
    <Notice query={await searchParams} />
    <LeaveDetails entry={entry} requester={person.display_name} own={own} canReview={!own && profile.role === 'hr'} />
  </>;
}
