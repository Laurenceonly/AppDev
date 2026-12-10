import { deleteDepartment } from '@/app/actions';
import { DepartmentForm } from '@/components/action-forms';
import { Submit } from '@/components/submit';
import { Empty, Notice, PageHeading, RecordSummary, type PageQuery } from '@/components/ui';
import { hrSession } from '@/lib/supabase';
import { RecordFilters } from '@/components/record-filters';

export const metadata = { title: 'Departments' };

export default async function Departments({ searchParams }: { searchParams: PageQuery }) {
  const { db } = await hrSession();
  const [{ data, error }, { data: staff, error: staffError }] = await Promise.all([
    db.from('departments').select('id, name').order('name'), db.from('profiles').select('department_id'),
  ]);
  if (error || staffError) throw new Error('Departments could not be loaded');
  const totals = new Map<string, number>();
  for (const { department_id } of staff) {
    if (department_id) totals.set(department_id, (totals.get(department_id) ?? 0) + 1);
  }
  const query = await searchParams;
  const search = typeof query.q === 'string' ? query.q.trim().slice(0, 100) : '';
  const selected = query.filter === 'assigned' || query.filter === 'empty' ? query.filter : '';
  const visible = data.filter((department) => (!search || department.name.toLowerCase().includes(search.toLowerCase())) && (!selected || (selected === 'assigned' ? (totals.get(department.id) ?? 0) > 0 : !totals.get(department.id))));
  return <><PageHeading title="Departments" description="Add departments and check how many staff are assigned to each." />
    <Notice query={query} />
    <DepartmentForm />
    <RecordFilters path="/workspace/departments" search={search} selected={selected} label="Assignment" options={[{ value: 'assigned', label: 'With staff' }, { value: 'empty', label: 'No staff' }]} />
    <p className="results-count">{visible.length} {visible.length === 1 ? 'department' : 'departments'} shown</p>
    <section className="sheet records" aria-label="Department list">{visible.length === 0 && <Empty title="No departments found" description={search || selected ? 'Try changing or clearing your filters.' : 'Add a department to start assigning staff.'} />}
      {visible.map((department) => <details className="record" key={department.id}>
        <RecordSummary action="Edit department"><span className="identity-copy"><strong>{department.name}</strong>
          <span>{totals.get(department.id) ?? 0} staff assigned</span></span></RecordSummary>
        <div className="record-form record-actions">
          <DepartmentForm department={department} />
          <form action={deleteDepartment}><input type="hidden" name="id" value={department.id} />
            <Submit label="Delete department" className="button danger" confirm={`Delete ${department.name}?`} /></form>
        </div>
      </details>)}
    </section></>;
}
