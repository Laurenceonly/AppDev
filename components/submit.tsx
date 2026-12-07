'use client';

import { useFormStatus } from 'react-dom';

export function Submit({ label, className = 'button primary', confirm }: { label: string; className?: string; confirm?: string }) {
  const { pending } = useFormStatus();
  return <button className={className} disabled={pending} type="submit" onClick={(event) => {
    if (confirm && !window.confirm(confirm)) event.preventDefault();
  }}>{pending ? 'Working…' : label}</button>;
}
