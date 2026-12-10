import { ChangePasswordForm, ProfileForm } from '@/components/action-forms';
import { Notice, PageHeading, type PageQuery } from '@/components/ui';
import { session } from '@/lib/supabase';

export const metadata = { title: 'My profile' };

export default async function Profile({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile, email } = await session();
  const { data: department, error } = profile.department_id
    ? await db.from('departments').select('name').eq('id', profile.department_id).maybeSingle()
    : { data: null, error: null };
  if (error) throw new Error('Department could not be loaded');
  return <><PageHeading title="My profile" description="Keep your display name current and view your staff assignment." />
    <Notice query={await searchParams} />
    <div className="profile-sections"><section className="sheet form-sheet" aria-labelledby="profile-details-title">
      <h2 id="profile-details-title">Profile details</h2>
      <dl className="details"><div><dt>Work email</dt><dd>{email ?? 'Unavailable'}</dd></div>
        <div><dt>Access</dt><dd>{profile.role === 'hr' ? 'HR administrator' : 'Employee'}</dd></div>
        <div><dt>Department</dt><dd>{department?.name ?? 'Unassigned'}</dd></div>
        <div><dt>Job title</dt><dd>{profile.job_title ?? 'Unassigned'}</dd></div></dl>
      <ProfileForm displayName={profile.display_name} />
    </section><section className="sheet form-sheet" aria-labelledby="change-password-title">
      <h2 id="change-password-title">Change password</h2>
      <p className="profile-section-description">Update the password you use to sign in.</p>
      <ChangePasswordForm />
    </section></div></>;
}
