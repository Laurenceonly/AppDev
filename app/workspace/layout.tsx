import { Brand } from '@/components/ui';
import { Navigation } from '@/components/navigation';
import { Submit } from '@/components/submit';
import { session } from '@/lib/supabase';
import { signOut } from '@/app/actions';

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await session();
  return <div className="workspace">
    <a className="skip" href="#main">Skip to content</a>
    <aside className="sidebar">
      <div className="sidebar-brand"><Brand /></div>
      <Navigation isHR={profile.role === 'hr'} />
      <div className="sidebar-account">
        <div className="identity"><span className="avatar" aria-hidden="true">{profile.display_name.trim().slice(0, 1).toUpperCase()}</span><div className="identity-copy"><strong>{profile.display_name}</strong><span>{profile.role === 'hr' ? 'HR administrator' : 'Employee'}</span></div></div>
        <form action={signOut}><Submit label="Sign out" pendingLabel="Signing out…" className="button quiet" /></form>
      </div>
    </aside>
    <main id="main" tabIndex={-1} className="workspace-content">{children}</main>
  </div>;
}
