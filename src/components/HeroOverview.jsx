import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  FileText,
  Radio,
  Terminal,
  UserX,
  Lock,
  Unlock,
  ArrowUpRight,
  ShieldAlert,
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

export default function HeroOverview() {
  const {
    navigateModule,
    readWarnings,
    readDocs,
    signalValues,
    signalAligned,
    operatorVerified,
    finalFileUnlocked,
    secretsCount,
  } = useArchive();

  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const modules = [
    {
      id: 'warnings',
      num: '01',
      title: 'SYSTEM WARNINGS',
      subtitle: 'READ THE WARNINGS',
      desc: 'Recovered operator advisories & hardware anomalies from Nov 1999.',
      icon: AlertTriangle,
      status: `${readWarnings.length}/5 INSPECTED`,
      tone: 'amber',
    },
    {
      id: 'archive',
      num: '02',
      title: 'THE ARCHIVE',
      subtitle: 'RECOVERED DOCUMENTS',
      desc: 'Research notes, audio transcripts, unsent letters & surveillance stills.',
      icon: FileText,
      status: `${readDocs.length}/7 READ`,
      tone: 'signal',
    },
    {
      id: 'signal',
      num: '03',
      title: 'SIGNAL ALIGNMENT',
      subtitle: 'TUNE THE SIGNAL',
      desc: 'Calibrate PHASE, HUM, and BLEED to isolate the suppressed carrier.',
      icon: Radio,
      status: signalAligned ? 'CARRIER LOCKED' : 'UNALIGNED',
      tone: signalAligned ? 'signal' : 'amber',
    },
    {
      id: 'terminal',
      num: '04',
      title: 'THE TERMINAL',
      subtitle: 'AUTOPSY CONSOLE',
      desc: 'Interactive kernel shell for memory scans, sector logs & decryption.',
      icon: Terminal,
      status: 'SHELL READY',
      tone: 'signal',
    },
    {
      id: 'ghost',
      num: '05',
      title: 'THE GHOST PROFILE',
      subtitle: 'FIND THE OPERATOR',
      desc: 'Trace the unlogged Terminal 08 operator and unlock File 07.',
      icon: UserX,
      status: operatorVerified ? 'ID: T. WREN' : 'UNRESOLVED',
      tone: operatorVerified ? 'signal' : 'critical',
    },
  ];

  return (
    <section
      ref={containerRef}
      className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:py-10"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN: Editorial Headline + 5 Modules */}
        <div className="lg:col-span-7 space-y-6">
          <div className="hero-reveal border border-grid bg-panel p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className="text-signal">CINEMATIC ENTRY / CLARITY LAYER</span>
              <span className="text-muted">HALCYON ARCHIVE // 1999–2003 → 2026</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl xl:text-[64px] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-bone">
              A SIGNAL
              <br />
              WAS NEVER
              <br />
              SUPPOSED TO
              <br />
              <span className="text-signal animate-glitch-subtle inline-block">BE FOUND.</span>
            </h1>

            <p className="mt-5 border-l-2 border-signal/60 pl-4 font-mono text-xs uppercase tracking-[0.16em] text-ash">
              &ldquo;THE INTERNET NEVER FORGOT WHAT HAPPENED.&rdquo;
            </p>

            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-ash">
              In November 1999, four researchers at an isolated network node intercepted an
              unrouted transmission arriving 47 milliseconds before it was sent. Three days
              later, Station 08 went dark. This surviving mirror should be read-only—yet the
              cursor is still waiting for input.
            </p>
          </div>

          {/* 5 Archive Modules Index */}
          <div className="hero-reveal space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span>ARCHIVE MODULES // SELECT SECTOR</span>
              <span>CLEARANCE: VISITOR</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {modules.map((mod, idx) => {
                const Icon = mod.icon;
                const badgeColor =
                  mod.tone === 'critical'
                    ? 'text-critical border-critical/40 bg-critical/10'
                    : mod.tone === 'amber'
                    ? 'text-amber border-amber/40 bg-amber/10'
                    : 'text-signal border-signal/40 bg-signal/10';

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => navigateModule(mod.id)}
                    className={`group flex flex-col justify-between border border-grid bg-panel p-4 text-left transition-all hover:border-signal/60 hover:bg-surface ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                          <Icon className="h-3.5 w-3.5 text-signal" />
                          <span>MODULE {mod.num}</span>
                        </div>
                        <span
                          className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${badgeColor}`}
                        >
                          {mod.status}
                        </span>
                      </div>

                      <h2 className="font-display text-lg font-bold uppercase tracking-[0.04em] text-bone group-hover:text-signal transition-colors">
                        {mod.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-ash">{mod.desc}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-grid pt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted group-hover:text-bone">
                      <span>{mod.subtitle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: System Instructions, Signal Preview, Diagnostics, Restricted File 07 */}
        <div className="lg:col-span-5 space-y-5">
          {/* System Instructions */}
          <div className="hero-reveal border border-grid bg-panel p-5">
            <div className="mb-3 flex items-center justify-between border-b border-grid pb-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-bone">INVESTIGATION PROTOCOL</span>
              <span className="text-signal">STEPWISE ACCESS</span>
            </div>
            <ol className="space-y-2.5 font-mono text-xs text-ash">
              <li className="flex gap-2.5">
                <span className="text-signal">01.</span>
                <span>Inspect system warnings for calibration offsets and anomaly clues.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-signal">02.</span>
                <span>
                  Cross-reference recovered documents to isolate{' '}
                  <span className="text-bone">PHASE</span>, <span className="text-bone">HUM</span>,
                  and <span className="text-bone">BLEED</span> values.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-signal">03.</span>
                <span>Align the carrier in Module 03 to reconstruct corrupted records.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-signal">04.</span>
                <span>
                  Interrogate the Autopsy Console &amp; confirm the unknown operator in Module 05.
                </span>
              </li>
            </ol>
          </div>

          {/* Signal Alignment Telemetry Preview */}
          <div className="hero-reveal border border-grid bg-panel p-5">
            <div className="mb-3 flex items-center justify-between border-b border-grid pb-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-bone">SIGNAL ALIGNMENT TELEMETRY</span>
              <span className={signalAligned ? 'text-signal' : 'text-amber'}>
                {signalAligned ? 'LOCKED' : 'DRIFTING'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono">
              <div className="border border-grid bg-void p-3">
                <div className="text-[10px] uppercase tracking-[0.16em] text-muted">PHASE</div>
                <div className="mt-1 text-xl font-semibold text-bone">
                  {String(signalValues.phase).padStart(2, '0')}
                </div>
              </div>
              <div className="border border-grid bg-void p-3">
                <div className="text-[10px] uppercase tracking-[0.16em] text-muted">HUM (HZ)</div>
                <div className="mt-1 text-xl font-semibold text-bone">
                  {String(signalValues.hum).padStart(2, '0')}
                </div>
              </div>
              <div className="border border-grid bg-void p-3">
                <div className="text-[10px] uppercase tracking-[0.16em] text-muted">BLEED</div>
                <div className="mt-1 text-xl font-semibold text-bone">
                  {String(signalValues.bleed).padStart(2, '0')}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigateModule('signal')}
              className="mt-3 flex w-full items-center justify-between border border-grid bg-surface px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-bone hover:border-signal hover:text-signal transition-colors"
            >
              <span>{signalAligned ? 'INSPECT LOCKED CARRIER' : 'OPEN SIGNAL DEMODULATOR'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Diagnostic Information */}
          <div className="hero-reveal border border-grid bg-panel p-5">
            <div className="mb-3 flex items-center justify-between border-b border-grid pb-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-bone">MIRROR DIAGNOSTICS</span>
              <span className="text-muted">NODE 10.0.8.8</span>
            </div>

            <dl className="grid grid-cols-2 gap-3 font-mono text-xs">
              <div className="border border-grid bg-void p-2.5">
                <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">CLOCK DRIFT</dt>
                <dd className="mt-0.5 text-amber">+47 ms / UNSYNCED</dd>
              </div>
              <div className="border border-grid bg-void p-2.5">
                <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">MIRROR SPAN</dt>
                <dd className="mt-0.5 text-bone">1999 — 2026</dd>
              </div>
              <div className="border border-grid bg-void p-2.5">
                <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">MEMORY SECTORS</dt>
                <dd className="mt-0.5 text-signal">07 PRIMARY / 01 HIDDEN</dd>
              </div>
              <div className="border border-grid bg-void p-2.5">
                <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">ANOMALIES FOUND</dt>
                <dd className="mt-0.5 text-bone">{secretsCount} / 7 LOGGED</dd>
              </div>
            </dl>
          </div>

          {/* Restricted File Preview */}
          <div
            className={`hero-reveal border p-5 ${
              finalFileUnlocked
                ? 'border-signal/60 bg-signal/5'
                : 'border-critical/40 bg-panel'
            }`}
          >
            <div className="mb-3 flex items-center justify-between border-b border-grid pb-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="flex items-center gap-2 text-bone">
                {finalFileUnlocked ? (
                  <Unlock className="h-3.5 w-3.5 text-signal" />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-critical" />
                )}
                RESTRICTED FILE 07
              </span>
              <span className={finalFileUnlocked ? 'text-signal' : 'text-critical'}>
                {finalFileUnlocked ? 'DECRYPTED' : 'SEALED'}
              </span>
            </div>

            <div className="font-mono text-xs text-ash leading-relaxed">
              {finalFileUnlocked ? (
                <p>
                  VAULT RECORD <span className="text-bone">FINAL_RECORD_07.enc</span> IS NOW
                  READABLE. OBSERVER LEDGER HAS BEEN UPDATED WITH YOUR SESSION TIMESTAMP.
                </p>
              ) : (
                <p className="flex items-start gap-2">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-critical" />
                  <span>
                    DO NOT OPEN FILE 07 WITHOUT SIGNAL ALIGNMENT (MODULE 03) AND OPERATOR
                    VERIFICATION (MODULE 05).
                  </span>
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateModule('ghost')}
              className={`mt-4 flex w-full items-center justify-between border px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                finalFileUnlocked
                  ? 'border-signal bg-signal/15 text-bone hover:bg-signal/25'
                  : 'border-critical/40 bg-void text-ash hover:border-critical hover:text-bone'
              }`}
            >
              <span>
                {finalFileUnlocked ? 'READ CLASSIFIED FILE 07' : 'PROCEED TO OPERATOR DOSSIER'}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
