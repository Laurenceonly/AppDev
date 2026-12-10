import { AssignmentForm } from '@/components/action-forms';
import { Empty, Notice, PageHeading, RecordSummary, type PageQuery } from '@/components/ui';
import { hrSession } from '@/lib/supabase';

export const metadata = { title: 'Staff directory' };

export default async function Directory({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await hrSession();
  const [staff, departments] = await Promise.all([
    db.from('profiles').select('id, display_name, department_id, job_title, role').order('display_name'),
    db.from('departments').select('id, name').order('name'),
  ]);
  if (staff.error || departments.error) throw new Error('Directory could not be loaded');
  const names = new Map(departments.data.map((department) => [department.id, department.name]));
  return <><PageHeading title="Staff directory" description="Find staff and update their department or job title." />
    <Notice query={await searchParams} />
    <section className="sheet records" aria-label="Registered staff">
      {staff.data.length === 0 && <Empty title="No staff to show" description="Registered staff will appear here when their profiles are available." />}
      {staff.data.map((person) => person.id === profile.id ? (
      <div key={person.id} className="record own-assignment"><span className="identity-copy"><strong>{person.display_name}</strong><span>{person.job_title ?? 'HR administrator'} · {names.get(person.department_id) ?? 'Unassigned'}</span></span><span className="own-assignment-label">Your profile</span></div>
      ) : (
      <details key={person.id} className="record">
        <RecordSummary action="Edit assignment"><span className="identity-copy">
          <strong>{person.display_name}</strong><span>{person.job_title ?? (person.role === 'hr' ? 'HR administrator' : 'Employee')} · {names.get(person.department_id) ?? 'Unassigned'}</span>
        </span></RecordSummary>
        <AssignmentForm person={{ id: person.id, department_id: person.department_id, job_title: person.job_title }} departments={departments.data} />
      </details>))}</section></>;
}
