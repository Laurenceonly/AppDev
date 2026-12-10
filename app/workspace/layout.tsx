import { MobileNavigation } from '@/components/mobile-navigation';
import { Submit } from '@/components/submit';
import { session } from '@/lib/supabase';
import { signOut } from '@/app/actions';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await session();
  return <div className="workspace">
    <a className="skip" href="#main">Skip to content</a>
    <aside className="sidebar">
      <MobileNavigation isHR={profile.role === 'hr'} />
    </aside>
    <div className="workspace-body">
      <header className="workspace-topbar">
        <details className="account-menu">
          <summary className="account-trigger">
            <span className="avatar" aria-hidden="true">{profile.display_name.trim().slice(0, 1).toUpperCase()}</span>
            <span className="identity-copy"><strong>{profile.display_name}</strong><span>{profile.role === 'hr' ? 'HR administrator' : 'Employee'}</span></span>
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <div className="account-popover">
            <Link href="/workspace/profile">My profile</Link>
            <form action={signOut}><Submit label="Sign out" pendingLabel="Signing out…" className="button quiet" /></form>
          </div>
        </details>
      </header>
      <main id="main" tabIndex={-1} className="workspace-content">{children}</main>
    </div>
  </div>;
}
