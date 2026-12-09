import React, { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronRight, EyeOff, ArrowLeft } from 'lucide-react';
import { WARNINGS } from '../data/warnings';
import { useArchive } from '../context/ArchiveContext';
import { audioEngine } from '../utils/audioEngine';

export default function ModuleWarnings() {
  const {
    readWarnings,
    markWarningRead,
    secrets,
    unlockWarningClue,
    navigateModule,
  } = useArchive();

  const [expandedId, setExpandedId] = useState('WRN-001');

  const toggleWarning = (id) => {
    audioEngine.playRelayClick();
    markWarningRead(id);
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-grid pb-5">
        <div>
          <button
            type="button"
            onClick={() => navigateModule('overview')}
            className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted hover:text-signal transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            RETURN TO ARCHIVE ENTRY
          </button>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber">
            MODULE 01 // SYSTEM WARNINGS
          </div>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] text-bone">
            READ THE WARNINGS.
          </h1>
        </div>

        <div className="border border-grid bg-panel px-4 py-2.5 font-mono text-xs text-ash">
          INSPECTED: <span className="text-bone">{readWarnings.length}</span> / {WARNINGS.length}
        </div>
      </div>

      <div className="space-y-3">
        {WARNINGS.map((warning) => {
          const isOpen = expandedId === warning.id;
          const isRead = readWarnings.includes(warning.id);
          const severityStyle =
            warning.severity === 'CRITICAL'
              ? 'border-critical/50 text-critical bg-critical/10'
              : warning.severity === 'AMBER'
              ? 'border-amber/50 text-amber bg-amber/10'
              : 'border-grid text-muted bg-void';

          return (
            <div
              key={warning.id}
              className={`border transition-colors ${
                isOpen ? 'border-signal/50 bg-panel' : 'border-grid bg-surface hover:border-grid-strong'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleWarning(warning.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-wrap items-center justify-between gap-3 p-4 sm:p-5 text-left"
              >
                <div className="flex items-start gap-3 sm:items-center">
                  <AlertTriangle
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      warning.severity === 'CRITICAL'
                        ? 'text-critical'
                        : warning.severity === 'AMBER'
                        ? 'text-amber'
                        : 'text-muted'
                    }`}
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-ash">{warning.code}</span>
                      <span className="text-muted">//</span>
                      <span className="text-muted">{warning.timestamp}</span>
                      {isRead && (
                        <span className="text-signal">[LOGGED]</span>
                      )}
                    </div>
                    <h2 className="mt-1 font-display text-lg sm:text-xl font-bold uppercase tracking-[0.02em] text-bone animate-glitch-subtle">
                      {warning.headline}
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${severityStyle}`}
                  >
                    {warning.severity}
                  </span>
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4 text-signal" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-muted" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-grid bg-void/70 px-4 py-5 sm:px-6">
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {warning.sector} — {warning.summary}
                  </div>

                  <div className="space-y-3 text-sm leading-relaxed text-ash max-w-3xl">
                    {warning.details.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Secret #3: Invisible / stealth clickable clue embedded inside Warning 003 */}
                  {warning.hasHiddenClue && (
                    <div className="mt-4 border-t border-grid pt-4">
                      {!secrets.warningClue ? (
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="text-muted">
                            MARGIN HEX TRACE:{' '}
                            <button
                              type="button"
                              onClick={unlockWarningClue}
                              title="Inspect hidden margin trace"
                              className="cursor-pointer font-mono text-[#18221b] hover:text-signal focus:text-signal transition-colors duration-300 select-none"
                            >
                              [{warning.hiddenClueLabel}]
                            </button>
                          </span>
                          <span className="text-[10px] text-muted/60">
                            UNALLOCATED MARGIN BYTE
                          </span>
                        </div>
                      ) : (
                        <div className="border border-signal/40 bg-signal/10 p-4 font-mono text-xs">
                          <div className="mb-1.5 flex items-center gap-2 text-signal uppercase tracking-[0.14em]">
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>{warning.hiddenClueReveal.title}</span>
                          </div>
                          <p className="text-bone/90 leading-relaxed">
                            {warning.hiddenClueReveal.body}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-4 border border-grid bg-panel px-3 py-2 font-mono text-[11px] text-critical/80">
                    CORRUPTED_TAIL &gt; {warning.corruptedFragment}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
