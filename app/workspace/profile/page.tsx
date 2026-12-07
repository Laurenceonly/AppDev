import { saveProfile } from '@/app/actions';
import { Submit } from '@/components/submit';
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
    <section className="sheet form-sheet">
      <dl className="details"><div><dt>Work email</dt><dd>{email ?? 'Unavailable'}</dd></div>
        <div><dt>Access</dt><dd>{profile.role === 'hr' ? 'HR administrator' : 'Employee'}</dd></div>
        <div><dt>Department</dt><dd>{department?.name ?? 'Unassigned'}</dd></div>
        <div><dt>Job title</dt><dd>{profile.job_title ?? 'Unassigned'}</dd></div></dl>
      <form className="form-stack separated" action={saveProfile}>
        <label>Display name<input name="display_name" defaultValue={profile.display_name} minLength={2} maxLength={80} required /></label>
        <div className="form-footer"><Submit label="Save profile" /></div>
      </form>
    </section></>;
}
