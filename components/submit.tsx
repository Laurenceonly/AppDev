'use client';

import { useId, useRef } from 'react';
import { useFormStatus } from 'react-dom';

export function Submit({ label, className = 'button primary', confirm, confirmDescription, pendingLabel = 'Working…' }: {
  label: string;
  className?: string;
  confirm?: string;
  confirmDescription?: string;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  return <>
    <button ref={button} className={className} disabled={pending} aria-busy={pending || undefined} aria-haspopup={confirm ? 'dialog' : undefined} type="submit" onClick={(event) => {
      if (!confirm) return;
      event.preventDefault();
      if (!event.currentTarget.form?.reportValidity()) return;
      dialog.current?.showModal();
    }}>
      <span className="submit-label">
        <span aria-hidden={pending}>{label}</span>
        <span aria-hidden={!pending}>{pendingLabel}</span>
      </span>
    </button>
    {confirm && <dialog className="confirm-dialog" ref={dialog} aria-labelledby={titleId} aria-describedby={confirmDescription ? descriptionId : undefined}>
      <h2 id={titleId}>{confirm}</h2>
      {confirmDescription && <p id={descriptionId} className="confirm-description">{confirmDescription}</p>}
      <div className="form-footer">
        <button type="button" className="button secondary" onClick={() => dialog.current?.close()}>Cancel</button>
        <button type="button" className={className.includes('danger') ? 'button danger' : 'button primary'} onClick={() => {
          dialog.current?.close();
          const submitter = button.current;
          if (submitter) submitter.form?.requestSubmit(submitter);
        }}>{label}</button>
      </div>
    </dialog>}
  </>;
}
