import React, { useEffect, useState } from 'react';
import { useArchive } from '../context/ArchiveContext';
import { audioEngine } from '../utils/audioEngine';

const BOOT_LINES = [
  { text: 'HALCYON // SUBNET-09 RECOVERY KERNEL v0.99b', delay: 220 },
  { text: 'INITIALIZING ARCHIVE...', delay: 560 },
  { text: 'RESTORING MEMORY SECTORS [0x0000 - 0x08FF]...', delay: 980 },
  { text: 'CHECKING SIGNAL INTEGRITY... [DRIFT DETECTED: +47ms]', delay: 1450 },
  { text: 'RECOVERED FILES: 07 (01 VAULT SEALED)', delay: 1920 },
  { text: 'CONNECTION ESTABLISHED.', delay: 2420 },
];

export default function BootSequence() {
  const { setIntroDone, setSkipIntroPref } = useArchive();
  const [visibleLines, setVisibleLines] = useState(0);
  const [flickerOut, setFlickerOut] = useState(false);

  useEffect(() => {
    const timers = BOOT_LINES.map((line, index) =>
      setTimeout(() => {
        setVisibleLines(index + 1);
      }, line.delay)
    );

    const flickerTimer = setTimeout(() => {
      setFlickerOut(true);
    }, 3050);

    const completeTimer = setTimeout(() => {
      setIntroDone(true);
    }, 3450);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(flickerTimer);
      clearTimeout(completeTimer);
    };
  }, [setIntroDone]);

  const handleSkip = (remember) => {
    audioEngine.playRelayClick();
    if (remember) {
      setSkipIntroPref(true);
    }
    setIntroDone(true);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#030504] p-6 sm:p-10 font-mono transition-opacity duration-300 ${
        flickerOut ? 'opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-label="Archive Initialization"
    >
      <div className="crt-scanlines pointer-events-none fixed inset-0 opacity-60" />

      <div className="relative z-10 flex items-center justify-between border-b border-grid pb-3 text-[11px] uppercase tracking-[0.2em] text-muted">
        <span>HALCYON-MIRROR // 1999–2003</span>
        <span>NODE: 10.0.8.8</span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-2xl space-y-2.5 text-xs sm:text-sm">
        <div className="mb-4 flex items-center gap-2 text-signal">
          <span className="inline-block h-3 w-1.5 bg-signal animate-cursor" />
          <span className="text-[11px] uppercase tracking-[0.22em] text-ash">
            SYSTEM BOOT // COLD START
          </span>
        </div>

        {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
          <div
            key={line.text}
            className={`tracking-wider ${
              i === BOOT_LINES.length - 1
                ? 'text-signal font-medium'
                : i === 3
                ? 'text-amber'
                : 'text-bone/90'
            }`}
          >
            <span className="mr-3 text-muted">[{String(i + 1).padStart(2, '0')}]</span>
            {line.text}
          </div>
        ))}

        {visibleLines > 0 && visibleLines < BOOT_LINES.length && (
          <div className="pt-1 text-signal">
            <span className="inline-block h-3.5 w-2 bg-signal animate-cursor" />
          </div>
        )}
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-grid pt-4 text-[11px] uppercase tracking-[0.18em]">
        <span className="text-muted">DO NOT SYNCHRONIZE SYSTEM CLOCK</span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleSkip(true)}
            className="text-ash hover:text-bone transition-colors underline underline-offset-4"
          >
            SKIP &amp; REMEMBER PREFERENCE
          </button>
          <button
            type="button"
            onClick={() => handleSkip(false)}
            className="border border-grid px-3 py-1.5 text-bone hover:border-signal hover:text-signal transition-colors"
          >
            SKIP INTRO
          </button>
        </div>
      </div>
    </div>
  );
}
