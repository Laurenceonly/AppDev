import Link from 'next/link';
import { BrandMark } from './brand-mark';
import { AuthFields } from './action-forms';
import { Notice, type PageQuery } from './ui';

export function AuthForm({ signup = false, query }: { signup?: boolean; query: Awaited<PageQuery> }) {
  return <main className="auth-layout">
    <section className="auth-shell">
      <div className="auth-content">
        <div className="auth-form-brand"><BrandMark className="auth-form-mark" /><span>StaffDesk</span></div>
        <div className="auth-form">
          <h1>{signup ? 'Create your account' : 'Welcome back'}</h1>
          <p className="auth-copy">{signup ? 'Use your work email to set up your staff account.' : 'Enter your account details below to continue.'}</p>
          <Notice query={query} />
          <AuthFields signup={signup} />
        </div>
        <p className="auth-switch">{signup ? <>Already have an account? <Link href="/login" prefetch>Sign in</Link></> : <>Don’t have an account? <Link href="/signup" prefetch>Create an account</Link></>}</p>
      </div>
      <div className="auth-photo" aria-hidden="true" />
    </section>
  </main>;
}
