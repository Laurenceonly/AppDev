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
    return <Link key={href} href={href} aria-current={path === href ? 'page' : current ? 'location' : undefined}><Icon size={17} aria-hidden="true" />{label}</Link>;
  };
  return <nav aria-label="Workspace" className="navigation">
    <div className="nav-group" role="group" aria-label="My workspace">{common.map(render)}</div>
    {isHR && <div className="nav-group" role="group" aria-labelledby="hr-navigation-label"><span className="nav-label" id="hr-navigation-label">HR management</span>{management.map(render)}</div>}
  </nav>;
}
