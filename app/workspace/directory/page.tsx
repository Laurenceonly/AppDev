import { assignStaff } from '@/app/actions';
import { Submit } from '@/components/submit';
import { Notice, PageHeading, type PageQuery } from '@/components/ui';
import { hrSession } from '@/lib/supabase';

export const metadata = { title: 'Staff directory' };

export default async function Directory({ searchParams }: { searchParams: PageQuery }) {
  const { db } = await hrSession();
  const [staff, departments] = await Promise.all([
    db.from('profiles').select('id, display_name, department_id, job_title, role').order('display_name'),
    db.from('departments').select('id, name').order('name'),
  ]);
  if (staff.error || departments.error) throw new Error('Directory could not be loaded');
  const names = new Map(departments.data.map((department) => [department.id, department.name]));
  return <><PageHeading title="Staff directory" description="View registered staff and manage department and job assignments." />
    <Notice query={await searchParams} />
    <section className="sheet records" aria-label="Registered staff">{staff.data.map((person) => (
      <details key={person.id} className="record">
        <summary><span className="identity"><span className="avatar" aria-hidden="true">{person.display_name.slice(0, 1).toUpperCase()}</span><span>
          <strong>{person.display_name}</strong><span>{person.job_title ?? (person.role === 'hr' ? 'HR administrator' : 'Employee')} · {names.get(person.department_id) ?? 'Unassigned'}</span>
        </span></span><span className="expand-label">Edit assignment</span></summary>
        <form className="form-stack record-form" action={assignStaff}>
          <input type="hidden" name="id" value={person.id} />
          <div className="field-grid"><label>Department<select name="department_id" defaultValue={person.department_id ?? ''}>
            <option value="">Unassigned</option>{departments.data.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}
          </select></label><label>Job title<input name="job_title" defaultValue={person.job_title ?? ''} minLength={2} maxLength={80} /></label></div>
          <div className="form-footer"><Submit label="Save assignment" /></div>
        </form>
      </details>))}</section></>;
}
