import Link from 'next/link';
import { Building2, CalendarCheck2 } from 'lucide-react';
import { signIn, signUp } from '@/app/actions';
import { settings } from '@/lib/supabase';
import { Brand, Notice, type PageQuery } from './ui';
import { Submit } from './submit';

export function AuthForm({ signup = false, query }: { signup?: boolean; query: Awaited<PageQuery> }) {
  return <main className="auth-layout">
    <section className="auth-content">
      <div className="auth-brand"><Brand /></div>
      <div className="auth-form">
        <h1>{signup ? 'Create your account' : 'Sign in to StaffDesk'}</h1>
        <p>{signup ? 'Get access to your staff profile and leave requests.' : 'Access your staff profile and leave requests.'}</p>
        <Notice query={settings() ? query : { error: 'setup' }} />
        <form action={signup ? signUp : signIn} className="form-stack">
          {signup && <label>Full name<input name="display_name" autoComplete="name" minLength={2} maxLength={80} required /></label>}
          <label>Work email<input type="email" name="email" autoComplete="email" required /></label>
          <label>Password<input type="password" name="password" autoComplete={signup ? 'new-password' : 'current-password'} minLength={signup ? 8 : undefined} maxLength={72} required /></label>
          <Submit label={signup ? 'Create account' : 'Sign in'} />
        </form>
        <p className="auth-switch">{signup ? <>Already have an account? <Link href="/login">Sign in</Link></> : <>New to StaffDesk? <Link href="/signup">Create an account</Link></>}</p>
      </div>
    </section>
    <aside className="auth-panel" aria-label="About StaffDesk">
      <div className="auth-panel-inner">
        <h2>Keep staff records and leave in one place.</h2>
        <div className="auth-features"><span><Building2 size={20} aria-hidden="true" />Staff and department records</span><span><CalendarCheck2 size={20} aria-hidden="true" />Leave requests and approvals</span></div>
      </div>
    </aside>
  </main>;
}
