import React from 'react';
import { X, Cpu, RotateCcw } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

export default function SecretDiagnosticModal() {
  const {
    diagnosticModalOpen,
    setDiagnosticModalOpen,
    secrets,
    secretsCount,
    signalValues,
    signalAligned,
    resetArchiveProgress,
  } = useArchive();

  if (!diagnosticModalOpen) return null;

  const secretRows = [
    { key: 'ghostTyped', label: '01 // GLOBAL GHOST KEYWORD INTERCEPT' },
    { key: 'logoClicks7', label: '02 // 7x EMBLEM DIAGNOSTIC ACCESS' },
    { key: 'warningClue', label: '03 // WARNING 003 MARGIN TRACE' },
    { key: 'terminalHiddenDoc', label: '04 // 2003 ORPHAN MIRROR COMMAND' },
    { key: 'unusualStatusSeen', label: '05 // ANOMALOUS HEADER TELEMETRY' },
    { key: 'docMutatedViewed', label: '06 // SIGNAL-MUTATED DOCUMENT VIEW' },
    { key: 'finalFileUnlocked', label: '07 // FILE 07 OBSERVER REVELATION' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Secret Hardware Diagnostic Screen"
    >
      <div className="w-full max-w-2xl border border-signal/60 bg-[#030504] p-6 font-mono shadow-[0_0_50px_rgba(93,155,118,0.18)]">
        <div className="mb-4 flex items-center justify-between border-b border-grid pb-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-signal">
            <Cpu className="h-4 w-4" />
            <span>DIAGNOSTIC SCREEN // LOW-LEVEL MEMORY DUMP</span>
          </div>
          <button
            type="button"
            onClick={() => setDiagnosticModalOpen(false)}
            aria-label="Close diagnostic screen"
            className="border border-grid p-1 text-ash hover:border-signal hover:text-bone"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-4 border border-grid bg-panel p-3 text-[11px] text-ash space-y-1">
          <div>0x0800: 48 41 4C 43 59 4F 4E 5F 30 38 // HALCYON_08</div>
          <div>
            0x0810: PHASE={signalValues.phase} HUM={signalValues.hum} BLEED=
            {signalValues.bleed} LOCK={signalAligned ? 'TRUE' : 'FALSE'}
          </div>
          <div className="text-amber">
            0x0820: MIRROR HOPS: 1999-11-17 -&gt; 2001-12-03 -&gt; 2003-04-02 -&gt; 2026-12-09
          </div>
        </div>

        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-bone">
            <span>ANOMALY DISCOVERY MATRIX</span>
            <span className="text-signal">{secretsCount} / 7</span>
          </div>
          <div className="space-y-1.5 text-xs">
            {secretRows.map((row) => {
              const found = secrets[row.key];
              return (
                <div
                  key={row.key}
                  className="flex items-center justify-between border border-grid bg-void px-3 py-2"
                >
                  <span className={found ? 'text-bone' : 'text-muted'}>{row.label}</span>
                  <span className={found ? 'text-signal' : 'text-muted'}>
                    {found ? '[DISCOVERED]' : '[UNDETECTED]'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-grid pt-4 text-[11px]">
          <button
            type="button"
            onClick={resetArchiveProgress}
            className="inline-flex items-center gap-1.5 border border-critical/50 px-3 py-1.5 text-critical hover:bg-critical/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            RESET ARCHIVE PROGRESS
          </button>
          <button
            type="button"
            onClick={() => setDiagnosticModalOpen(false)}
            className="border border-signal bg-signal/15 px-4 py-1.5 uppercase tracking-[0.15em] text-bone hover:bg-signal/25"
          >
            CLOSE DIAGNOSTICS
          </button>
        </div>
      </div>
    </div>
  );
}
