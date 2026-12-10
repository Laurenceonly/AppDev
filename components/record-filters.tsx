import Link from 'next/link';

export function RecordFilters({ path, search = '', status, selected = '', label, options }: {
  path: string; search?: string; status?: string; selected?: string;
  label: string; options: { value: string; label: string }[];
}) {
  return <form className="record-filters" action={path} method="get">
    {status && <input type="hidden" name="status" value={status} />}
    <label>Search<input name="q" type="search" defaultValue={search} placeholder="Search records" /></label>
    <label>{label}<select name="filter" defaultValue={selected}><option value="">All {label.toLowerCase()}s</option>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
    <button className="button secondary" type="submit">Apply filters</button>
    {(search || selected) && <Link className="filter-clear" href={status ? `${path}?status=${encodeURIComponent(status)}` : path}>Clear</Link>}
  </form>;
}
