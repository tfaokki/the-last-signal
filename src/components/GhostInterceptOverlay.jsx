import React from 'react';
import { X, Eye } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

export default function GhostInterceptOverlay() {
  const { ghostOverlayOpen, setGhostOverlayOpen, navigateModule } = useArchive();

  if (!ghostOverlayOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Ghost Operator Intercept"
    >
      <div className="w-full max-w-lg border border-critical/60 bg-[#050606] p-6 font-mono shadow-[0_0_60px_rgba(166,74,74,0.2)]">
        <div className="mb-4 flex items-center justify-between border-b border-grid pb-3">
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-critical">
            <Eye className="h-4 w-4 animate-pulse" />
            OP-08 // KEYWORD INTERCEPT: GHOST
          </span>
          <button
            type="button"
            onClick={() => setGhostOverlayOpen(false)}
            aria-label="Close intercept"
            className="border border-grid p-1 text-ash hover:border-critical hover:text-bone"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-bone/90">
          <p className="text-critical uppercase tracking-[0.12em]">
            &gt; YOU TYPED HIS CALLSIGN OUTSIDE THE TERMINAL.
          </p>
          <p className="text-ash">
            UNALLOCATED PROCESS <span className="text-bone">WREN_T.BIN</span> RESPONDED FROM
            TERMINAL 08.
          </p>
          <div className="border border-grid bg-void p-3.5 text-xs text-signal">
            &ldquo;I did not disappear on November 17. Check the badge number in File 02, then
            open Module 05.&rdquo;
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => setGhostOverlayOpen(false)}
            className="border border-grid px-4 py-2 text-xs uppercase tracking-[0.14em] text-ash hover:text-bone"
          >
            DISMISS
          </button>
          <button
            type="button"
            onClick={() => {
              setGhostOverlayOpen(false);
              navigateModule('ghost');
            }}
            className="border border-critical/60 bg-critical/15 px-4 py-2 text-xs uppercase tracking-[0.14em] text-bone hover:bg-critical/25"
          >
            OPEN OPERATOR PROFILE
          </button>
        </div>
      </div>
    </div>
  );
}
