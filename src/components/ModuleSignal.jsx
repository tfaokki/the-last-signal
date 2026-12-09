import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, Radio, CheckCircle2, Activity, Minus, Plus } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { audioEngine } from '../utils/audioEngine';

const CHANNELS = [
  {
    key: 'phase',
    label: 'PHASE',
    unit: 'ms',
    desc: 'Carrier oscillator drift compensation',
    hintRef: 'Reference: Warning 001 / File 01',
  },
  {
    key: 'hum',
    label: 'HUM',
    unit: 'Hz',
    desc: 'Sub-carrier acoustic notch filter',
    hintRef: 'Reference: Warning 003 / File 03',
  },
  {
    key: 'bleed',
    label: 'BLEED',
    unit: 'ch',
    desc: 'Loopback cross-talk socket attenuation',
    hintRef: 'Reference: File 04',
  },
];

export default function ModuleSignal() {
  const {
    TARGET_SIGNAL,
    signalValues,
    setSignalValues,
    signalAligned,
    navigateModule,
    openDocument,
  } = useArchive();

  const canvasRef = useRef(null);
  const unlockBannerRef = useRef(null);

  const phaseDiff = Math.abs(signalValues.phase - TARGET_SIGNAL.phase);
  const humDiff = Math.abs(signalValues.hum - TARGET_SIGNAL.hum);
  const bleedDiff = Math.abs(signalValues.bleed - TARGET_SIGNAL.bleed);

  const totalError = phaseDiff + humDiff + bleedDiff;
  const lockPercent = Math.max(0, Math.round(100 - (totalError / 150) * 100));
  const snrDb = (-18 + (lockPercent / 100) * 44).toFixed(1);

  const updateChannel = (key, rawVal) => {
    const clamped = Math.max(0, Math.min(99, Number(rawVal)));
    setSignalValues((prev) => ({ ...prev, [key]: clamped }));
    const nextTotal =
      (key === 'phase' ? Math.abs(clamped - TARGET_SIGNAL.phase) : phaseDiff) +
      (key === 'hum' ? Math.abs(clamped - TARGET_SIGNAL.hum) : humDiff) +
      (key === 'bleed' ? Math.abs(clamped - TARGET_SIGNAL.bleed) : bleedDiff);
    const ratio = Math.max(0, 1 - nextTotal / 120);
    audioEngine.playSignalPulse(ratio);
  };

  useEffect(() => {
    if (signalAligned && unlockBannerRef.current) {
      gsap.fromTo(
        unlockBannerRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }
      );
    }
  }, [signalAligned]);

  // Live multi-layer waveform canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let time = 0;

    const draw = () => {
      time += 0.045;
      const w = canvas.width;
      const h = canvas.height;
      const midY = h / 2;

      ctx.fillStyle = '#030504';
      ctx.fillRect(0, 0, w, h);

      // Subtle oscilloscope grid
      ctx.strokeStyle = 'rgba(100, 150, 115, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Target ghost reference trace
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(93, 155, 118, 0.22)';
      ctx.setLineDash([4, 4]);
      for (let x = 0; x < w; x += 2) {
        const y =
          midY +
          Math.sin(x * 0.028 + time * 1.4) * 34 +
          Math.sin(x * 0.075 - time) * 10;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Live modulated signal trace
      const noiseAmp = Math.min(34, bleedDiff * 0.65);
      const freqShift = 0.028 + (humDiff / 99) * 0.055;
      const phaseOffset = (phaseDiff / 99) * Math.PI * 2;

      ctx.beginPath();
      ctx.strokeStyle = signalAligned ? '#5D9B76' : lockPercent > 82 ? '#B89A5C' : '#E6E6DC';
      ctx.lineWidth = signalAligned ? 2.2 : 1.6;

      for (let x = 0; x < w; x += 2) {
        const jitter = signalAligned ? 0 : (Math.sin(x * 0.37 + time * 9) * noiseAmp) * 0.45;
        const y =
          midY +
          Math.sin(x * freqShift + time * 1.4 + phaseOffset) * 34 +
          Math.sin(x * 0.075 - time) * (signalAligned ? 10 : 14) +
          jitter;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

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
  }, [phaseDiff, humDiff, bleedDiff, lockPercent, signalAligned]);

  const getChannelStatus = (diff) => {
    if (diff === 0) return { label: 'LOCKED', cls: 'text-signal border-signal/50 bg-signal/15' };
    if (diff <= 5) return { label: 'RESONANCE', cls: 'text-amber border-amber/50 bg-amber/10' };
    return { label: 'DRIFTING', cls: 'text-muted border-grid bg-void' };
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
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
            MODULE 03 // SIGNAL ALIGNMENT
          </div>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] text-bone">
            TUNE THE SIGNAL.
          </h1>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="border border-grid bg-panel px-4 py-2">
            SNR: <span className="text-bone">{snrDb} dB</span>
          </div>
          <div
            className={`border px-4 py-2 ${
              signalAligned
                ? 'border-signal bg-signal/15 text-signal'
                : 'border-grid bg-panel text-amber'
            }`}
          >
            LOCK: {lockPercent}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Waveform & Diagnostics */}
        <div className="lg:col-span-7 space-y-5">
          <div className="border border-grid bg-panel p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="flex items-center gap-2 text-bone">
                <Activity className="h-4 w-4 text-signal" />
                CARRIER DEMODULATOR // OSCILLOSCOPE
              </span>
              <span className="text-muted">DASHED = TARGET HARMONIC</span>
            </div>

            <canvas
              ref={canvasRef}
              width={720}
              height={260}
              className="w-full h-auto border border-grid bg-void"
            />

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                <span>CARRIER COHERENCE</span>
                <span>{lockPercent}%</span>
              </div>
              <div className="h-2 w-full border border-grid bg-void">
                <div
                  className={`h-full transition-all duration-200 ${
                    signalAligned ? 'bg-signal' : lockPercent > 80 ? 'bg-amber' : 'bg-bone/60'
                  }`}
                  style={{ width: `${lockPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Live Diagnostic Feed */}
          <div className="border border-grid bg-panel p-5 font-mono text-xs space-y-2">
            <div className="border-b border-grid pb-2 text-[11px] uppercase tracking-[0.16em] text-muted">
              LIVE DIAGNOSTIC STREAM
            </div>
            <div className="text-ash">
              &gt; PHASE OFFSET DELTA:{' '}
              <span className={phaseDiff === 0 ? 'text-signal' : 'text-bone'}>
                {phaseDiff === 0 ? 'SYNCHRONIZED' : `±${phaseDiff} ms`}
              </span>
            </div>
            <div className="text-ash">
              &gt; SUB-CARRIER HUM FILTER:{' '}
              <span className={humDiff === 0 ? 'text-signal' : 'text-bone'}>
                {humDiff === 0 ? '62 Hz ISOLATED' : `${signalValues.hum} Hz (NOISE FLOOR HIGH)`}
              </span>
            </div>
            <div className="text-ash">
              &gt; LOOPBACK BLEED SUPPRESSION:{' '}
              <span className={bleedDiff === 0 ? 'text-signal' : 'text-bone'}>
                {bleedDiff === 0 ? '19 CHANNELS ISOLATED' : `${signalValues.bleed} ch (CROSS-TALK)`}
              </span>
            </div>
          </div>

          {signalAligned && (
            <div
              ref={unlockBannerRef}
              className="border border-signal bg-signal/10 p-5 sm:p-6 space-y-3"
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-signal">
                <CheckCircle2 className="h-4 w-4" />
                <span>SIGNAL RESTORED // UNKNOWN TRANSMISSION DETECTED</span>
              </div>
              <p className="font-mono text-xs sm:text-sm leading-relaxed text-bone">
                PAYLOAD DECODED: &ldquo;CALLSIGN T. WREN // NODE-08 // I NEVER LOGGED OUT.
                CHECK CORRUPTED PHOTOGRAPH DOC-06 AND PROCEED TO OPERATOR DOSSIER.&rdquo;
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openDocument('DOC-06')}
                  className="border border-signal bg-void px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-bone hover:bg-signal/20"
                >
                  INSPECT RECONSTRUCTED DOC-06
                </button>
                <button
                  type="button"
                  onClick={() => navigateModule('ghost')}
                  className="border border-signal bg-signal/20 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-bone hover:bg-signal/30"
                >
                  OPEN MODULE 05: OPERATOR
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Three Independent Controls */}
        <div className="lg:col-span-5 space-y-4">
          {CHANNELS.map((ch) => {
            const val = signalValues[ch.key];
            const diff = Math.abs(val - TARGET_SIGNAL[ch.key]);
            const status = getChannelStatus(diff);

            return (
              <div key={ch.key} className="border border-grid bg-panel p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Radio className="h-3.5 w-3.5 text-signal" />
                      <h2 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-bone">
                        {ch.label}
                      </h2>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">{ch.desc}</p>
                  </div>

                  <span
                    className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] ${status.cls}`}
                  >
                    {status.label}
                  </span>
                </div>

                <div className="my-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    aria-label={`Decrease ${ch.label}`}
                    onClick={() => updateChannel(ch.key, val - 1)}
                    className="flex h-9 w-9 items-center justify-center border border-grid bg-void text-ash hover:border-signal hover:text-bone transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <div className="flex-1">
                    <input
                      type="range"
                      min={0}
                      max={99}
                      value={val}
                      aria-label={ch.label}
                      onChange={(e) => updateChannel(ch.key, e.target.value)}
                      className="archive-slider"
                    />
                  </div>

                  <button
                    type="button"
                    aria-label={`Increase ${ch.label}`}
                    onClick={() => updateChannel(ch.key, val + 1)}
                    className="flex h-9 w-9 items-center justify-center border border-grid bg-void text-ash hover:border-signal hover:text-bone transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-grid pt-2.5 font-mono text-xs">
                  <span className="text-[10px] text-muted">{ch.hintRef}</span>
                  <span className="text-base font-semibold text-bone">
                    {String(val).padStart(2, '0')}{' '}
                    <span className="text-[11px] font-normal text-ash">{ch.unit}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
