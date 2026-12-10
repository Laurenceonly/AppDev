'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { Brand } from '@/components/ui';
import { Navigation } from '@/components/navigation';

export function MobileNavigation({ isHR, account }: { isHR: boolean; account: ReactNode }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return <div className={`sidebar-inner${open ? ' menu-open' : ''}`}>
    <div className="sidebar-header">
      <button ref={trigger} type="button" className="menu-toggle" aria-expanded={open} aria-controls="workspace-menu"
        onClick={() => setOpen((value) => !value)}>
        <Menu size={20} aria-hidden="true" />
        <span className="sr-only">Open navigation</span>
      </button>
      <div className="sidebar-brand"><Brand /></div>
    </div>
    <button type="button" className="drawer-backdrop" aria-label="Close navigation" tabIndex={-1} onClick={() => { setOpen(false); trigger.current?.focus(); }} />
    <div className="mobile-panel" id="workspace-menu">
      <div className="drawer-heading"><Brand /><button type="button" className="drawer-close" aria-label="Close navigation" onClick={() => { setOpen(false); trigger.current?.focus(); }}><X size={20} aria-hidden="true" /></button></div>
      <Navigation isHR={isHR} onNavigate={() => setOpen(false)} />
      <div className="sidebar-account" onClick={(event) => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>{account}</div>
    </div>
  </div>;
}
