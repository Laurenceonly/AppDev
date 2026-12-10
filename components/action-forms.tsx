'use client';

import { Fragment, useActionState, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { assignStaff, changePassword, saveDepartment, saveProfile, signIn, signUp } from '@/app/actions';
import { Submit } from './submit';
import { Notice } from './ui';
import { jobTitlesForDepartment } from '@/lib/job-titles';

function PasswordStrength({ password, id, showPrompt = false }: { password: string; id: string; showPrompt?: boolean }) {
  const types = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter((pattern) => pattern.test(password)).length;
  const level = password.length < 8 ? 1 : password.length >= 12 && types >= 3 ? 3 : password.length >= 10 && types >= 2 ? 2 : 1;
  const label = level === 3 ? 'Strong' : level === 2 ? 'Fair' : 'Weak';

  return <div id={id} className="password-feedback" aria-live="polite">
    {password ? <><div className={`password-meter level-${level}`} aria-hidden="true"><span /><span /><span /></div><span>Password strength: {label}{password.length < 8 ? ' · At least 8 characters required' : ''}</span></> : <span className={showPrompt ? undefined : 'auth-visually-hidden'}>{showPrompt ? 'Password strength will appear as you type.' : 'Password must be 8 to 72 characters.'}</span>}
  </div>;
}

function PasswordField({ signup }: { signup: boolean }) {
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  return <div className="field">
    <label htmlFor="auth-password">Password</label>
    <div className="password-input">
      <input type={visible ? 'text' : 'password'} id="auth-password" name="password" placeholder="Password" autoComplete={signup ? 'new-password' : 'current-password'} minLength={signup ? 8 : undefined} maxLength={72} aria-describedby={signup ? 'signup-password-hint' : undefined} value={password} onChange={(event) => setPassword(event.target.value)} required />
      <button type="button" className="password-toggle" aria-label={visible ? 'Hide password' : 'Show password'} aria-controls="auth-password" onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}</button>
    </div>
    {signup && <PasswordStrength password={password} id="signup-password-hint" />}
  </div>;
}

export function AuthFields({ signup }: { signup: boolean }) {
  const [state, action] = useActionState(signup ? signUp : signIn, null);
  return <form action={action} className="auth-fields form-stack">
    <Fragment key={state?.attempt ?? 0}>
      {state && <Notice query={{ error: state.error }} />}
      {signup && <label><span>Full name</span><input name="display_name" autoComplete="name" placeholder="Enter your full name" defaultValue={state?.fields.displayName} minLength={2} maxLength={80} required /></label>}
      <label><span>Work email</span><input type="email" name="email" autoComplete={signup ? 'email' : 'username'} placeholder="Enter your email" defaultValue={state?.fields.email} required /></label>
      <PasswordField signup={signup} />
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
    <Submit label={department ? 'Save name' : 'Add department'} pendingLabel={department ? 'Saving…' : 'Adding…'} className={department ? 'button secondary' : undefined} confirm={department ? 'Save this department name?' : 'Add this department?'} />
  </form>;
}

export function ProfileForm({ displayName }: { displayName: string }) {
  const [state, action] = useActionState(saveProfile, null);
  return <form action={action} className="form-stack separated">
    <Fragment key={state?.attempt ?? 0}>
      {state && <Notice query={{ error: state.error }} />}
      <label>Display name<input name="display_name" defaultValue={state?.fields.name ?? displayName} minLength={2} maxLength={80} required /></label>
    </Fragment>
    <div className="form-footer"><Submit label="Save profile" pendingLabel="Saving…" confirm="Save changes to your profile?" /></div>
  </form>;
}

export function ChangePasswordForm() {
  const [state, action] = useActionState(changePassword, null);
  const [password, setPassword] = useState('');
  return <form action={action} className="form-stack">
    {state && <Notice query={{ error: state.error }} />}
    <label>Current password<input type="password" name="current_password" autoComplete="current-password" required /></label>
    <div className="field"><label htmlFor="new-password">New password</label><input id="new-password" type="password" name="new_password" autoComplete="new-password" minLength={8} maxLength={72} aria-describedby="new-password-strength" value={password} onChange={(event) => setPassword(event.target.value)} required /><PasswordStrength password={password} id="new-password-strength" showPrompt /></div>
    <label>Confirm new password<input type="password" name="confirm_password" autoComplete="new-password" minLength={8} maxLength={72} required /></label>
    <div className="form-footer"><Submit label="Change password" pendingLabel="Updating…" confirm="Change your password?" /></div>
  </form>;
}

export function AssignmentForm({ person, departments }: {
  person: { id: string; department_id: string | null; job_title: string | null };
  departments: { id: string; name: string }[];
}) {
  const [state, action] = useActionState(assignStaff, null);
  const [departmentId, setDepartmentId] = useState(person.department_id ?? '');
  const [jobTitle, setJobTitle] = useState(person.job_title ?? '');
  const [customTitle, setCustomTitle] = useState('');
  const titleOptions = jobTitlesForDepartment(departments.find((department) => department.id === departmentId)?.name);
  return <form className="form-stack record-form" action={action}>
    <input type="hidden" name="id" value={person.id} />
    <Fragment key={state?.attempt ?? 0}>
      {state && <Notice query={{ error: state.error }} />}
      <div className="field-grid">
        <label>Department<select name="department_id" value={departmentId} onChange={(event) => setDepartmentId(event.target.value)}>
          <option value="">Unassigned</option>{departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}
        </select></label>
        <label>Job title<select name={jobTitle === '__custom__' ? undefined : 'job_title'} value={jobTitle} onChange={(event) => setJobTitle(event.target.value)}>
          <option value="">Unassigned</option>
          {jobTitle && jobTitle !== '__custom__' && !titleOptions.includes(jobTitle) && <option value={jobTitle}>{jobTitle} (current)</option>}
          {titleOptions.map((title) => <option key={title} value={title}>{title}</option>)}
          <option value="__custom__">Custom job title…</option>
        </select></label>
        {jobTitle === '__custom__' && <label>Custom job title<input name="job_title" value={customTitle} onChange={(event) => setCustomTitle(event.target.value)} minLength={2} maxLength={80} required /></label>}
      </div>
    </Fragment>
    <div className="form-footer"><Submit label="Save assignment" pendingLabel="Saving…" confirm="Save this staff assignment?" /></div>
  </form>;
}
