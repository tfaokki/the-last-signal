import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  UserX,
  Lock,
  Unlock,
  CheckCircle2,
  ShieldAlert,
  Volume2,
  Radio,
} from 'lucide-react';
import { GHOST_PROFILE } from '../data/ghostProfile';
import { useArchive } from '../context/ArchiveContext';
import { audioEngine } from '../utils/audioEngine';

function OperatorPortraitCanvas({ revealed }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let frame = 0;

    const draw = () => {
      frame += 1;
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = '#030504';
      ctx.fillRect(0, 0, w, h);

      // Calibration crosshairs
      ctx.strokeStyle = 'rgba(93, 155, 118, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w / 2, 12);
      ctx.lineTo(w / 2, h - 12);
      ctx.moveTo(12, h / 2);
      ctx.lineTo(w - 12, h / 2);
      ctx.stroke();

      if (revealed) {
        // Monochrome CRT silhouette
        ctx.fillStyle = '#15241b';
        ctx.beginPath();
        ctx.ellipse(w / 2, h * 0.88, 72, 62, 0, Math.PI, 0);
        ctx.fill();

        ctx.fillStyle = '#1e3326';
        ctx.beginPath();
        ctx.ellipse(w / 2, h * 0.44, 34, 42, 0, 0, Math.PI * 2);
        ctx.fill();

        // Subtle glasses / eye glint
        ctx.strokeStyle = 'rgba(230, 230, 220, 0.5)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(w / 2 - 22, h * 0.39, 17, 10);
        ctx.strokeRect(w / 2 + 5, h * 0.39, 17, 10);

        ctx.fillStyle = '#5D9B76';
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillText('ID: WREN, THOMAS // BADGE #08', 14, h - 14);
      } else {
        // Redacted static portrait
        for (let i = 0; i < 45; i += 1) {
          const x = (Math.sin(i * 12.9 + frame * 0.04) * 0.5 + 0.5) * (w - 40);
          const y = (Math.cos(i * 7.3 + frame * 0.03) * 0.5 + 0.5) * (h - 20);
          ctx.fillStyle = i % 7 === 0 ? 'rgba(166,74,74,0.35)' : 'rgba(93,155,118,0.18)';
          ctx.fillRect(x, y, 28, 2);
        }
        ctx.fillStyle = '#A64A4A';
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillText('BIOMETRIC FRAME // UNRESOLVED', 14, h - 14);
      }

      // Scanlines
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      for (let y = 0; y < h; y += 3) {
        ctx.fillRect(0, y, w, 1);
      }

      animId = requestAnimationFrame(draw);
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      draw();
      cancelAnimationFrame(animId);
    } else {
      animId = requestAnimationFrame(draw);
    }

    return () => cancelAnimationFrame(animId);
  }, [revealed]);

  return (
    <canvas
      ref={canvasRef}
      width={280}
      height={260}
      className="w-full h-auto border border-grid bg-void"
    />
  );
}

export default function ModuleGhost() {
  const {
    signalAligned,
    operatorVerified,
    verifyOperator,
    finalFileUnlocked,
    unlockFinalFile,
    endingChoice,
    setEndingChoice,
    navigateModule,
    audioEnabled,
    toggleAudio,
  } = useArchive();

  const [identityInput, setIdentityInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [liveTime, setLiveTime] = useState(() => new Date().toISOString());

  useEffect(() => {
    const id = setInterval(() => {
      setLiveTime(new Date().toISOString());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const handleVerifySubmit = (e) => {
    e.preventDefault();
    const cleaned = identityInput.trim().toUpperCase();
    if (GHOST_PROFILE.acceptedInputs.includes(cleaned)) {
      setErrorMsg('');
      verifyOperator();
    } else {
      audioEngine.playGhostSting();
      setErrorMsg(
        'DESIGNATION MISMATCH. Check File 02, Warning 003 margin, or DOC-06 after signal lock.'
      );
    }
  };

  const handlePlayMessage = () => {
    if (!audioEnabled) {
      toggleAudio();
    }
    audioEngine.playSignalLockChord();
  };

  const viewportStr =
    typeof window !== 'undefined'
      ? `${window.innerWidth}x${window.innerHeight}`
      : 'UNKNOWN';

  const timezoneStr =
    typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : 'UTC';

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
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-critical">
            MODULE 05 // THE GHOST PROFILE
          </div>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] text-bone">
            FIND THE OPERATOR.
          </h1>
        </div>

        <div className="border border-grid bg-panel px-4 py-2 font-mono text-xs">
          IDENTITY:{' '}
          <span className={operatorVerified ? 'text-signal' : 'text-critical'}>
            {operatorVerified ? GHOST_PROFILE.resolvedName : 'UNRESOLVED'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Portrait, Metadata & Last Message */}
        <div className="lg:col-span-4 space-y-5">
          <div className="border border-grid bg-panel p-4">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="flex items-center gap-1.5">
                <UserX className="h-3.5 w-3.5 text-signal" />
                RECOVERED PHOTOGRAPH
              </span>
              <span>{operatorVerified ? 'RESOLVED' : 'REDACTED'}</span>
            </div>
            <OperatorPortraitCanvas revealed={operatorVerified || signalAligned} />
          </div>

          <div className="border border-grid bg-panel p-5 font-mono text-xs space-y-3">
            <div className="border-b border-grid pb-2 text-[11px] uppercase tracking-[0.16em] text-bone">
              LAST RECORDED TRANSMISSION
            </div>
            <p className="text-ash italic leading-relaxed">
              {signalAligned
                ? GHOST_PROFILE.transcriptQuote
                : '[AUDIO ENCRYPTED — ALIGN CARRIER SIGNAL IN MODULE 03 TO DEMODULATE]'}
            </p>
            <button
              type="button"
              onClick={handlePlayMessage}
              disabled={!signalAligned}
              className={`flex w-full items-center justify-center gap-2 border px-3 py-2 text-[11px] uppercase tracking-[0.15em] transition-colors ${
                signalAligned
                  ? 'border-signal bg-signal/10 text-bone hover:bg-signal/20'
                  : 'border-grid bg-void text-muted cursor-not-allowed'
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" />
              {signalAligned ? 'PLAY CARRIER ECHO' : 'SIGNAL LOCK REQUIRED'}
            </button>
          </div>

          <div className="border border-grid bg-panel p-5 font-mono text-xs space-y-2">
            <div className="border-b border-grid pb-2 text-[11px] uppercase tracking-[0.16em] text-muted">
              CORRUPTED METADATA
            </div>
            {GHOST_PROFILE.corruptedMetadata.map((item) => (
              <div key={item} className="text-[11px] text-ash">
                &gt; {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Dossier, Activity History, Verification Gate & Final File 07 */}
        <div className="lg:col-span-8 space-y-6">
          <div className="border border-grid bg-panel p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 font-mono text-xs">
              <div className="border border-grid bg-void p-3">
                <div className="text-[10px] uppercase text-muted">DESIGNATION</div>
                <div className="mt-1 text-sm text-bone">
                  {operatorVerified
                    ? `${GHOST_PROFILE.resolvedName} (${GHOST_PROFILE.designation})`
                    : GHOST_PROFILE.designation}
                </div>
              </div>
              <div className="border border-grid bg-void p-3">
                <div className="text-[10px] uppercase text-muted">ORIGIN NODE</div>
                <div className="mt-1 text-sm text-bone">{GHOST_PROFILE.originNode}</div>
              </div>
              <div className="sm:col-span-2 border border-grid bg-void p-3">
                <div className="text-[10px] uppercase text-muted">LAST KNOWN CONNECTION</div>
                <div className="mt-1 text-sm text-amber">{GHOST_PROFILE.lastKnownConnection}</div>
              </div>
            </div>

            {/* Activity History */}
            <div className="mt-6">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                OPERATOR ACTIVITY HISTORY [1999–2026]
              </div>
              <div className="space-y-2">
                {GHOST_PROFILE.activityHistory.map((entry) => (
                  <div
                    key={entry.date}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-grid bg-void p-3 font-mono text-xs"
                  >
                    <div>
                      <span className="text-signal">{entry.date}</span>
                      <p className="mt-0.5 text-ash">{entry.event}</p>
                    </div>
                    <span
                      className={`self-start sm:self-center shrink-0 border px-2 py-0.5 text-[10px] uppercase ${
                        entry.status === 'CRITICAL'
                          ? 'border-critical/40 text-critical'
                          : entry.status === 'ACTIVE'
                          ? 'border-signal/50 text-signal'
                          : 'border-grid text-muted'
                      }`}
                    >
                      {entry.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Operator Verification & Final Classified File Gate */}
          <div className="border border-grid bg-panel p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-bone">CLEARANCE VERIFICATION // FILE 07</span>
              <span className={finalFileUnlocked ? 'text-signal' : 'text-amber'}>
                {finalFileUnlocked ? 'UNLOCKED' : '2 KEYS REQUIRED'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 font-mono text-xs">
              <div
                className={`border p-3 ${
                  signalAligned ? 'border-signal/50 bg-signal/10' : 'border-grid bg-void'
                }`}
              >
                <div className="flex items-center gap-2">
                  {signalAligned ? (
                    <CheckCircle2 className="h-4 w-4 text-signal" />
                  ) : (
                    <Radio className="h-4 w-4 text-amber" />
                  )}
                  <span className="text-bone">KEY 01: SIGNAL ALIGNMENT</span>
                </div>
                <div className="mt-1 text-[11px] text-ash">
                  {signalAligned
                    ? 'CARRIER 47-62-19 LOCKED.'
                    : 'Incomplete. Align controls in Module 03.'}
                </div>
              </div>

              <div
                className={`border p-3 ${
                  operatorVerified ? 'border-signal/50 bg-signal/10' : 'border-grid bg-void'
                }`}
              >
                <div className="flex items-center gap-2">
                  {operatorVerified ? (
                    <CheckCircle2 className="h-4 w-4 text-signal" />
                  ) : (
                    <Lock className="h-4 w-4 text-critical" />
                  )}
                  <span className="text-bone">KEY 02: OPERATOR IDENTITY</span>
                </div>
                <div className="mt-1 text-[11px] text-ash">
                  {operatorVerified
                    ? 'VERIFIED: THOMAS WREN'
                    : 'Enter operator surname or badge ID below.'}
                </div>
              </div>
            </div>

            {!operatorVerified && (
              <form onSubmit={handleVerifySubmit} className="space-y-3">
                <label
                  htmlFor="operator-id-input"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ash"
                >
                  IDENTIFY THE OPERATOR AT TERMINAL 08:
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="operator-id-input"
                    type="text"
                    value={identityInput}
                    onChange={(e) => setIdentityInput(e.target.value)}
                    placeholder="ENTER OPERATOR NAME OR BADGE..."
                    className="flex-1 border border-grid bg-void px-3.5 py-2.5 font-mono text-xs text-bone uppercase placeholder:text-muted focus:border-signal focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="border border-signal bg-signal/15 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-bone hover:bg-signal/25 transition-colors"
                  >
                    VERIFY IDENTITY
                  </button>
                </div>
                {errorMsg && (
                  <p className="font-mono text-[11px] text-critical">{errorMsg}</p>
                )}
              </form>
            )}

            {operatorVerified && !finalFileUnlocked && (
              <div className="pt-1">
                {signalAligned ? (
                  <button
                    type="button"
                    onClick={unlockFinalFile}
                    className="flex w-full items-center justify-center gap-2 border border-signal bg-signal/20 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-bone hover:bg-signal/30 transition-colors"
                  >
                    <Unlock className="h-4 w-4" />
                    DECRYPT FINAL CLASSIFIED FILE (FILE 07)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigateModule('signal')}
                    className="flex w-full items-center justify-center gap-2 border border-amber/60 bg-amber/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-amber hover:bg-amber/20"
                  >
                    <Radio className="h-4 w-4" />
                    COMPLETE SIGNAL ALIGNMENT IN MODULE 03 TO UNLOCK FILE 07
                  </button>
                )}
              </div>
            )}

            {/* Secret #7: Surprise Ending inside Final Classified File 07 */}
            {finalFileUnlocked && (
              <div className="border border-critical/50 bg-[#050806] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                  <span className="flex items-center gap-2 text-critical">
                    <ShieldAlert className="h-4 w-4" />
                    FILE 07 // FINAL_RECORD_07.enc [DECRYPTED]
                  </span>
                  <span className="text-signal">OBSERVER LEDGER</span>
                </div>

                <div className="space-y-3 font-mono text-xs sm:text-sm leading-relaxed text-bone/90">
                  <p className="text-amber">
                    &gt;&gt; SYSTEM NOTICE: FILE 07 WAS NEVER RECORDED IN 1999.
                  </p>
                  <p>
                    &gt;&gt; When Subnet-09 detected a carrier arriving 47 milliseconds before it
                    was sent, Kestrel, Vance, and Rostova assumed they were receiving a signal from
                    an external source. They were looking at an acoustic mirror.
                  </p>
                  <p>
                    &gt;&gt; Thomas Wren (#08-WREN) remained at Terminal 08 after November 17 to
                    hold the mirror open. The archive does not store the past. It indexes whoever
                    decodes it next.
                  </p>

                  <div className="border border-grid bg-void p-4 text-xs space-y-1.5 text-signal">
                    <div className="text-muted uppercase tracking-[0.16em]">
                      CURRENT SESSION APPENDED TO PERMANENT ARCHIVE:
                    </div>
                    <div>OBSERVER_STATUS : CONNECTED (YOU)</div>
                    <div>LIVE_TIMESTAMP  : {liveTime}</div>
                    <div>VIEWPORT_FRAME  : {viewportStr}</div>
                    <div>LOCAL_TIMEZONE  : {timezoneStr}</div>
                    <div>ASSIGNED_CHAIR  : TERMINAL 08</div>
                  </div>

                  <p className="text-ash">
                    &gt;&gt; You did not discover the last surviving copy of the archive. You
                    are the reason it was still running.
                  </p>
                </div>

                {!endingChoice ? (
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playRelayClick();
                        setEndingChoice('TERMINATED');
                      }}
                      className="border border-critical/60 bg-critical/10 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-bone hover:bg-critical/20"
                    >
                      TERMINATE CONNECTION
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playSignalLockChord();
                        setEndingChoice('REMAINED');
                      }}
                      className="border border-signal bg-signal/15 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-bone hover:bg-signal/25"
                    >
                      REMAIN AT TERMINAL 08
                    </button>
                  </div>
                ) : (
                  <div className="border-t border-grid pt-4 font-mono text-xs text-signal">
                    {endingChoice === 'TERMINATED'
                      ? '>> CONNECTION SEVERED. YET THE 62 HZ CARRIER CONTINUES IN MEMORY.'
                      : '>> SESSION LOCKED TO TERMINAL 08. NEXT VISITOR EXPECTED: [UNKNOWN].'}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
