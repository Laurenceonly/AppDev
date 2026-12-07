import { Building2 } from 'lucide-react';
import { deleteDepartment, saveDepartment } from '@/app/actions';
import { Submit } from '@/components/submit';
import { Empty, Notice, PageHeading, type PageQuery } from '@/components/ui';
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
  return <><PageHeading title="Departments" description="Manage the departments used to organize staff records." />
    <Notice query={await searchParams} />
    <form className="sheet inline-form" action={saveDepartment}>
      <label>New department name<input name="name" placeholder="e.g. Finance" minLength={2} maxLength={70} required /></label>
      <Submit label="Add department" />
    </form>
    <section className="sheet records" aria-label="Department list">{data.length === 0 && <Empty title="No departments" description="Add a department to start assigning staff." />}
      {data.map((department) => <details className="record" key={department.id}>
        <summary><span className="identity"><span className="row-icon"><Building2 size={19} aria-hidden="true" /></span>
          <span><strong>{department.name}</strong><span>{totals.get(department.id) ?? 0} staff assigned</span></span></span><span className="expand-label">Edit department</span></summary>
        <div className="record-form record-actions">
          <form className="inline-form" action={saveDepartment}><input type="hidden" name="id" value={department.id} />
            <label>Department name<input name="name" defaultValue={department.name} minLength={2} maxLength={70} required /></label>
            <Submit label="Save name" className="button secondary" /></form>
          <form action={deleteDepartment}><input type="hidden" name="id" value={department.id} />
            <Submit label="Delete department" className="button danger" confirm={`Delete ${department.name}?`} /></form>
        </div>
      </details>)}
    </section></>;
}
