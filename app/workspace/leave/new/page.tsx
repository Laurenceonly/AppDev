import Link from 'next/link';
import { LeaveForm } from '@/components/leave-form';
import { Notice, PageHeading, type PageQuery } from '@/components/ui';

export const metadata = { title: 'New leave request' };

export default async function NewLeave({ searchParams }: { searchParams: PageQuery }) {
  return <><Link className="back-link" href="/workspace/leave">My leave</Link>
    <PageHeading title="New leave request" description="Choose the dates you need off and send the request to HR." />
    <Notice query={await searchParams} /><LeaveForm /></>;
}
