import Link from 'next/link';
import { settings } from '@/lib/supabase';
import { AuthFields } from './action-forms';
import { Brand, Notice, type PageQuery } from './ui';

export function AuthForm({ signup = false, query }: { signup?: boolean; query: Awaited<PageQuery> }) {
  return <main className="auth-layout">
    <section className="auth-content">
      <div className="auth-brand"><Brand /></div>
      <div className="auth-form">
        <h1>{signup ? 'Create your account' : 'Sign in to StaffDesk'}</h1>
        <p>{signup ? 'Use your work email to set up your staff account.' : 'Use your work email to access your workspace.'}</p>
        <Notice query={settings() ? query : { error: 'setup' }} />
        <AuthFields signup={signup} />
        <p className="auth-switch">{signup ? <>Already have an account? <Link href="/login">Sign in</Link></> : <>New to StaffDesk? <Link href="/signup">Create an account</Link></>}</p>
      </div>
    </section>
  </main>;
}
