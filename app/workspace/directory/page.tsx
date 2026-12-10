import { AssignmentForm } from '@/components/action-forms';
import { Empty, Notice, PageHeading, RecordSummary, type PageQuery } from '@/components/ui';
import { hrSession } from '@/lib/supabase';
import { RecordFilters } from '@/components/record-filters';

export const metadata = { title: 'Staff directory' };

export default async function Directory({ searchParams }: { searchParams: PageQuery }) {
  const { db, profile } = await hrSession();
  const [staff, departments] = await Promise.all([
    db.from('profiles').select('id, display_name, department_id, job_title, role').order('display_name'),
    db.from('departments').select('id, name').order('name'),
  ]);
  if (staff.error || departments.error) throw new Error('Directory could not be loaded');
  const query = await searchParams;
  const search = typeof query.q === 'string' ? query.q.trim().slice(0, 100) : '';
  const selectedDepartment = typeof query.filter === 'string' ? query.filter : '';
  const names = new Map(departments.data.map((department) => [department.id, department.name]));
  const visibleStaff = staff.data.filter((person) => (!selectedDepartment || (selectedDepartment === 'unassigned' ? !person.department_id : person.department_id === selectedDepartment)) && (!search || `${person.display_name} ${person.job_title ?? ''} ${names.get(person.department_id) ?? ''}`.toLowerCase().includes(search.toLowerCase())));
  return <><PageHeading title="Staff directory" description="Find staff and update their department or job title." />
    <Notice query={query} />
    <RecordFilters path="/workspace/directory" search={search} selected={selectedDepartment} label="Department" options={[{ value: 'unassigned', label: 'Unassigned' }, ...departments.data.map((department) => ({ value: department.id, label: department.name }))]} />
    <p className="results-count">{visibleStaff.length} {visibleStaff.length === 1 ? 'person' : 'people'} shown</p>
    <section className="sheet records" aria-label="Registered staff">
      {visibleStaff.length === 0 && <Empty title="No staff found" description="Try a different search or department." />}
      {visibleStaff.map((person) => person.id === profile.id ? (
      <div key={person.id} className="record own-assignment"><span className="identity-copy"><strong>{person.display_name}</strong><span>{person.job_title ?? 'HR administrator'} · {names.get(person.department_id) ?? 'Unassigned'}</span></span><span className="own-assignment-label">Your profile</span></div>
      ) : (
      <details key={person.id} className="record">
        <RecordSummary action="Edit assignment" mobileAction="Edit"><span className="identity-copy">
          <strong>{person.display_name}</strong><span>{person.job_title ?? (person.role === 'hr' ? 'HR administrator' : 'Employee')} · {names.get(person.department_id) ?? 'Unassigned'}</span>
        </span></RecordSummary>
        <AssignmentForm person={{ id: person.id, department_id: person.department_id, job_title: person.job_title }} departments={departments.data} />
      </details>))}</section></>;
}
