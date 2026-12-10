import Link from 'next/link';
import { PageHeading } from '@/components/ui';

export default function WorkspaceNotFound() {
  return <>
    <PageHeading title="Page not found" description="This record is unavailable. Return to your leave list to find a request you can open." />
    <Link className="button secondary" href="/workspace/leave">Go to My leave</Link>
  </>;
}
