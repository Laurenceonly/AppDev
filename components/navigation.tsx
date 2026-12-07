'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, CalendarDays, ClipboardCheck, ContactRound, House, UserRound } from 'lucide-react';

const common = [
  { label: 'Overview', href: '/workspace', icon: House },
  { label: 'My leave', href: '/workspace/leave', icon: CalendarDays },
  { label: 'My profile', href: '/workspace/profile', icon: UserRound },
];

const management = [
  { label: 'Leave review', href: '/workspace/review', icon: ClipboardCheck },
  { label: 'Staff directory', href: '/workspace/directory', icon: ContactRound },
  { label: 'Departments', href: '/workspace/departments', icon: Building2 },
];

export function Navigation({ isHR }: { isHR: boolean }) {
  const path = usePathname();
  const render = ({ label, href, icon: Icon }: (typeof common)[number]) => {
    const current = path === href || (href !== '/workspace' && path.startsWith(`${href}/`));
    return <Link key={href} href={href} aria-current={current ? 'page' : undefined}><Icon size={18} aria-hidden="true" />{label}</Link>;
  };
  return <nav aria-label="Workspace" className="navigation">
    <div>{common.map(render)}</div>
    {isHR && <div className="management"><span>HR management</span>{management.map(render)}</div>}
  </nav>;
}
