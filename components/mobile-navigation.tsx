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
      <div className="sidebar-brand"><Brand /></div>
      <button ref={trigger} type="button" className="menu-toggle" aria-expanded={open} aria-controls="workspace-menu"
        onClick={() => setOpen((value) => !value)}>
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        <span className="sr-only">{open ? 'Close navigation' : 'Open navigation'}</span>
      </button>
    </div>
    <div className="mobile-panel" id="workspace-menu">
      <Navigation isHR={isHR} onNavigate={() => setOpen(false)} />
      <div className="sidebar-account" onClick={(event) => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>{account}</div>
    </div>
  </div>;
}
