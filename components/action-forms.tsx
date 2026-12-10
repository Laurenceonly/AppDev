'use client';

import { Fragment, useActionState } from 'react';
import { assignStaff, saveDepartment, saveProfile, signIn, signUp } from '@/app/actions';
import { Submit } from './submit';
import { Notice } from './ui';

export function AuthFields({ signup }: { signup: boolean }) {
  const [state, action] = useActionState(signup ? signUp : signIn, null);
  return <form action={action} className="form-stack">
    <Fragment key={state?.attempt ?? 0}>
      {state && <Notice query={{ error: state.error }} />}
      {signup && <label>Full name<input name="display_name" autoComplete="name" defaultValue={state?.fields.displayName} minLength={2} maxLength={80} required /></label>}
      <label>Work email<input type="email" name="email" autoComplete={signup ? 'email' : 'username'} defaultValue={state?.fields.email} required /></label>
      <div className="field">
        <label htmlFor="auth-password">Password</label>
        <input type="password" id="auth-password" name="password" autoComplete={signup ? 'new-password' : 'current-password'} minLength={signup ? 8 : undefined} maxLength={72} aria-describedby={signup ? 'signup-password-hint' : undefined} required />
        {signup && <span className="field-hint" id="signup-password-hint">Use 8 to 72 characters.</span>}
      </div>
    </Fragment>
    <Submit label={signup ? 'Create account' : 'Sign in'} pendingLabel={signup ? 'Creating account…' : 'Signing in…'} />
  </form>;
}

export function DepartmentForm({ department }: { department?: { id: string; name: string } }) {
  const [state, action] = useActionState(saveDepartment, null);
  return <form action={action} className={department ? 'inline-form' : 'sheet inline-form'}>
    {department && <input type="hidden" name="id" value={department.id} />}
    <Fragment key={state?.attempt ?? 0}>
      {state && <Notice query={{ error: state.error }} />}
      <label>{department ? 'Department name' : 'New department name'}
        <input name="name" defaultValue={state?.fields.name ?? department?.name} minLength={2} maxLength={70} required />
      </label>
    </Fragment>
    <Submit label={department ? 'Save name' : 'Add department'} pendingLabel={department ? 'Saving…' : 'Adding…'} className={department ? 'button secondary' : undefined} />
  </form>;
}

export function ProfileForm({ displayName }: { displayName: string }) {
  const [state, action] = useActionState(saveProfile, null);
  return <form action={action} className="form-stack separated">
    <Fragment key={state?.attempt ?? 0}>
      {state && <Notice query={{ error: state.error }} />}
      <label>Display name<input name="display_name" defaultValue={state?.fields.name ?? displayName} minLength={2} maxLength={80} required /></label>
    </Fragment>
    <div className="form-footer"><Submit label="Save profile" pendingLabel="Saving…" /></div>
  </form>;
}

export function AssignmentForm({ person, departments }: {
  person: { id: string; department_id: string | null; job_title: string | null };
  departments: { id: string; name: string }[];
}) {
  const [state, action] = useActionState(assignStaff, null);
  return <form className="form-stack record-form" action={action}>
    <input type="hidden" name="id" value={person.id} />
    <Fragment key={state?.attempt ?? 0}>
      {state && <Notice query={{ error: state.error }} />}
      <div className="field-grid">
        <label>Department<select name="department_id" defaultValue={state?.fields.departmentId ?? person.department_id ?? ''}>
          <option value="">Unassigned</option>{departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}
        </select></label>
        <label>Job title<input name="job_title" defaultValue={state?.fields.jobTitle ?? person.job_title ?? ''} minLength={2} maxLength={80} /></label>
      </div>
    </Fragment>
    <div className="form-footer"><Submit label="Save assignment" pendingLabel="Saving…" /></div>
  </form>;
}
