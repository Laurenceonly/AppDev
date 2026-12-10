import { MobileNavigation } from '@/components/mobile-navigation';
import { Submit } from '@/components/submit';
import { session } from '@/lib/supabase';
import { signOut } from '@/app/actions';
import Link from 'next/link';

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await session();
  return <div className="workspace">
    <a className="skip" href="#main">Skip to content</a>
    <aside className="sidebar">
      <MobileNavigation isHR={profile.role === 'hr'} account={<>
        <Link href="/workspace/profile" className="account-identity">
          <span className="avatar" aria-hidden="true">{profile.display_name.trim().slice(0, 1).toUpperCase()}</span>
          <span className="identity-copy"><strong>{profile.display_name}</strong><span>{profile.role === 'hr' ? 'HR administrator' : 'Employee'}</span></span>
        </Link>
        <form action={signOut}><Submit label="Sign out" pendingLabel="Signing out…" className="button account-signout" confirm="Ready to sign out?" confirmDescription="You can sign back in whenever you need to access your workspace." /></form>
      </>} />
    </aside>
    <main id="main" tabIndex={-1} className="workspace-content">{children}</main>
  </div>;
}
