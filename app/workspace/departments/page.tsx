import { deleteDepartment } from '@/app/actions';
import { DepartmentForm } from '@/components/action-forms';
import { Submit } from '@/components/submit';
import { Empty, Notice, PageHeading, RecordSummary, type PageQuery } from '@/components/ui';
import { hrSession } from '@/lib/supabase';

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
  return <><PageHeading title="Departments" description="Add departments and check how many staff are assigned to each." />
    <Notice query={await searchParams} />
    <DepartmentForm />
    <section className="sheet records" aria-label="Department list">{data.length === 0 && <Empty title="No departments" description="Add a department to start assigning staff." />}
      {data.map((department) => <details className="record" key={department.id}>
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
