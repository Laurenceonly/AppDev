'use client';

import { PageHeading } from '@/components/ui';

export default function WorkspaceError({ reset }: { reset: () => void }) {
  return <><PageHeading title="Couldn’t load this page" description="Check your connection and try loading the page again." />
    <button type="button" className="button primary" onClick={reset}>Try again</button></>;
}
