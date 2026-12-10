import Link from 'next/link';
import { Brand, PageHeading } from '@/components/ui';

export default function NotFound() {
  return <main className="auth-layout">
    <div className="auth-content">
      <div className="auth-brand"><Brand /></div>
      <PageHeading title="Page not found" description="Check the address or return to StaffDesk." />
      <Link className="button primary" href="/">Return to StaffDesk</Link>
    </div>
  </main>;
}
