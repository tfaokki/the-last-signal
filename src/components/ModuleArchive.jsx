import React, { useEffect, useRef } from 'react';
import {
  FileText,
  Lock,
  Unlock,
  ArrowLeft,
  Radio,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react';
import { DOCUMENTS, HIDDEN_DOCUMENT_08 } from '../data/documents';
import { useArchive } from '../context/ArchiveContext';

function CorruptedPhotoCanvas({ reconstructed }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let tick = 0;

    const renderFrame = () => {
      tick += 1;
      const w = canvas.width;
      const h = canvas.height;

      // Dark CRT base
      ctx.fillStyle = '#040805';
      ctx.fillRect(0, 0, w, h);

      // Room C grid lines (desk & monitor outline)
      ctx.strokeStyle = reconstructed
        ? 'rgba(93, 155, 118, 0.35)'
        : 'rgba(93, 155, 118, 0.16)';
      ctx.lineWidth = 1;
      ctx.strokeRect(24, 24, w - 48, h - 48);

      // Desk surface
      ctx.fillStyle = '#0a120d';
      ctx.fillRect(60, h * 0.68, w - 120, h * 0.2);

      // CRT monitor silhouette on desk
      ctx.fillStyle = '#111d15';
      ctx.fillRect(w * 0.36, h * 0.34, w * 0.28, h * 0.32);
      ctx.fillStyle = reconstructed ? 'rgba(93, 155, 118, 0.24)' : 'rgba(93, 155, 118, 0.09)';
      ctx.fillRect(w * 0.38, h * 0.37, w * 0.24, h * 0.22);

      if (reconstructed) {
        // Reconstructed operator silhouette facing camera
        ctx.fillStyle = '#17281e';
        // Shoulders / torso
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.72, 68, 52, 0, Math.PI, 0);
        ctx.fill();
        // Head
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.45, 24, 0, Math.PI * 2);
        ctx.fill();

        // Subtle glowing eyes/reflection from CRT
        ctx.fillStyle = '#E6E6DC';
        ctx.fillRect(w * 0.485, h * 0.445, 3, 2);
        ctx.fillRect(w * 0.512, h * 0.445, 3, 2);

        // Date reflection on monitor behind
        ctx.fillStyle = 'rgba(230, 230, 220, 0.65)';
        ctx.font = '11px "IBM Plex Mono", monospace';
        ctx.fillText('2026-12-09 // OP-08', w * 0.4, h * 0.5);
        ctx.fillStyle = '#5D9B76';
        ctx.fillText('T. WREN // HE NEVER LEFT', 34, h - 32);
      } else {
        // Heavy block corruption & horizontal tearing
        for (let i = 0; i < 24; i += 1) {
          const y = ((i * 19 + tick * 2) % (h - 60)) + 30;
          const tearW = 40 + ((i * 37) % 160);
          const x = 30 + ((i * 53 + tick) % (w - tearW - 60));
          ctx.fillStyle =
            i % 5 === 0 ? 'rgba(166, 74, 74, 0.24)' : 'rgba(93, 155, 118, 0.14)';
          ctx.fillRect(x, y, tearW, 3);
        }
        ctx.fillStyle = 'rgba(166, 74, 74, 0.75)';
        ctx.font = '11px "IBM Plex Mono", monospace';
        ctx.fillText('SIGNAL CORRUPTION // 59% BLOCK LOSS', 34, h - 32);
      }

      // Scanlines
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      for (let y = 0; y < h; y += 3) {
        ctx.fillRect(0, y, w, 1);
      }

      animId = requestAnimationFrame(renderFrame);
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      renderFrame();
      cancelAnimationFrame(animId);
    } else {
      animId = requestAnimationFrame(renderFrame);
    }

    return () => cancelAnimationFrame(animId);
  }, [reconstructed]);

  return (
    <div className="border border-grid bg-void p-3">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        <span className="flex items-center gap-1.5">
          <ImageIcon className="h-3.5 w-3.5 text-signal" />
          CAM #02 // {reconstructed ? 'RECONSTRUCTED FRAME' : 'RAW CORRUPTED CAPTURE'}
        </span>
        <span className={reconstructed ? 'text-signal' : 'text-critical'}>
          {reconstructed ? 'INTEGRITY 96%' : 'INTEGRITY 41%'}
        </span>
      </div>
      <canvas
        ref={canvasRef}
        width={520}
        height={280}
        className="w-full h-auto border border-grid bg-[#030504]"
      />
    </div>
  );
}

export default function ModuleArchive() {
  const {
    selectedDocId,
    selectDocInArchive,
    readDocs,
    signalAligned,
    finalFileUnlocked,
    secrets,
    navigateModule,
  } = useArchive();

  const docs = secrets.terminalHiddenDoc
    ? [...DOCUMENTS, HIDDEN_DOCUMENT_08]
    : DOCUMENTS;

  const activeDoc = docs.find((d) => d.id === selectedDocId) || docs[0];

  const isDocMutated =
    signalAligned && (activeDoc.id === 'DOC-06' || activeDoc.id === 'DOC-02');

  const displayIntegrity =
    activeDoc.id === 'DOC-06' && signalAligned
      ? activeDoc.mutatedIntegrity
      : activeDoc.integrity;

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
            MODULE 02 // THE ARCHIVE
          </div>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] text-bone">
            RECOVERED DOCUMENTS.
          </h1>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          {signalAligned && (
            <span className="border border-signal/50 bg-signal/10 px-3 py-2 text-signal uppercase tracking-[0.14em]">
              SIGNAL RECONSTRUCTION ACTIVE
            </span>
          )}
          <div className="border border-grid bg-panel px-4 py-2 text-ash">
            RECORDS: <span className="text-bone">{docs.length}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar: Document List */}
        <div className="lg:col-span-4 space-y-2">
          {docs.map((doc) => {
            const isSelected = doc.id === activeDoc.id;
            const isRead = readDocs.includes(doc.id);
            const isLockedFinal = doc.isFinalFile && !finalFileUnlocked;
            const hasMutated = signalAligned && (doc.id === 'DOC-06' || doc.id === 'DOC-02');

            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => selectDocInArchive(doc.id)}
                className={`w-full border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-signal bg-panel'
                    : 'border-grid bg-surface hover:border-grid-strong'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.15em]">
                  <span className={doc.isSecret ? 'text-amber' : 'text-muted'}>
                    {doc.code}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {hasMutated && (
                      <span className="text-signal">[UPDATED]</span>
                    )}
                    {isLockedFinal ? (
                      <Lock className="h-3 w-3 text-critical" />
                    ) : isRead ? (
                      <span className="text-ash">READ</span>
                    ) : null}
                  </div>
                </div>

                <div className="mt-1 font-display text-sm font-semibold text-bone">
                  {doc.title}
                </div>
                <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-muted">
                  <span>{doc.category}</span>
                  <span>{doc.recoveryDate}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Pane: Custom Document Viewer */}
        <div className="lg:col-span-8 border border-grid bg-panel p-5 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-grid pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-signal">{activeDoc.id}</span>
                <span className="text-muted">//</span>
                <span className="text-ash">{activeDoc.classification}</span>
                {activeDoc.clueTag && (
                  <span className="border border-amber/40 bg-amber/10 px-2 py-0.5 text-[10px] text-amber">
                    {activeDoc.clueTag}
                  </span>
                )}
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-bone">
                {activeDoc.title}
              </h2>
            </div>

            {isDocMutated && (
              <div className="flex items-center gap-1.5 border border-signal/50 bg-signal/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-signal">
                <Sparkles className="h-3.5 w-3.5" />
                <span>ALTERED AFTER SIGNAL LOCK</span>
              </div>
            )}
          </div>

          {/* Document Metadata Grid */}
          <dl className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono text-xs">
            <div className="border border-grid bg-void p-2.5">
              <dt className="text-[10px] uppercase text-muted">RECOVERY DATE</dt>
              <dd className="mt-0.5 text-bone">{activeDoc.recoveryDate}</dd>
            </div>
            <div className="border border-grid bg-void p-2.5">
              <dt className="text-[10px] uppercase text-muted">INTEGRITY</dt>
              <dd
                className={`mt-0.5 ${
                  displayIntegrity >= 80
                    ? 'text-signal'
                    : displayIntegrity >= 60
                    ? 'text-amber'
                    : 'text-critical'
                }`}
              >
                {displayIntegrity}%
              </dd>
            </div>
            <div className="col-span-2 border border-grid bg-void p-2.5">
              <dt className="text-[10px] uppercase text-muted">AUTHOR / ORIGIN</dt>
              <dd className="mt-0.5 text-bone truncate">{activeDoc.author}</dd>
            </div>
          </dl>

          {/* Visual Artifact Canvas for DOC-06 */}
          {activeDoc.isVisualArtifact && (
            <div className="mb-6">
              <CorruptedPhotoCanvas reconstructed={signalAligned} />
            </div>
          )}

          {/* Final File Locked / Unlocked state */}
          {activeDoc.isFinalFile ? (
            <div className="space-y-4">
              {finalFileUnlocked ? (
                <div className="border border-signal/50 bg-signal/10 p-5 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-signal">
                    <Unlock className="h-4 w-4" />
                    <span>FILE 07 DECRYPTED — VIEW COMPLETE RECORD IN MODULE 05</span>
                  </div>
                  <p className="text-sm text-bone leading-relaxed">
                    Vault decryption succeeded. Open Module 05 (The Ghost Profile) to inspect the
                    full unsealed record and observer ledger entry.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateModule('ghost')}
                    className="border border-signal bg-signal/20 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-bone hover:bg-signal/30"
                  >
                    OPEN FINAL FILE IN MODULE 05
                  </button>
                </div>
              ) : (
                <div className="border border-critical/40 bg-critical/10 p-5 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-critical">
                    <Lock className="h-4 w-4" />
                    <span>ENCRYPTED RECORD // ACCESS DENIED</span>
                  </div>
                  <p className="text-sm text-ash leading-relaxed">
                    File 07 requires two keys before decryption:
                    <br />
                    1. Aligned carrier signal in <strong className="text-bone">Module 03</strong>{' '}
                    ({signalAligned ? 'COMPLETE' : 'PENDING'}).
                    <br />
                    2. Verified operator identity in{' '}
                    <strong className="text-bone">Module 05</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateModule(signalAligned ? 'ghost' : 'signal')}
                    className="inline-flex items-center gap-2 border border-critical/50 bg-void px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-bone hover:border-signal hover:text-signal"
                  >
                    <Radio className="h-3.5 w-3.5" />
                    {signalAligned ? 'GO TO OPERATOR PROFILE' : 'GO TO SIGNAL ALIGNMENT'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <p className="border-l-2 border-grid-strong pl-3 font-mono text-xs text-ash italic">
                {activeDoc.id === 'DOC-06' && signalAligned
                  ? activeDoc.mutatedSummary
                  : activeDoc.summary}
              </p>

              <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-bone/90">
                {(activeDoc.id === 'DOC-06' && signalAligned
                  ? activeDoc.mutatedParagraphs
                  : activeDoc.paragraphs
                ).map((para, index) => {
                  if (
                    activeDoc.id === 'DOC-02' &&
                    signalAligned &&
                    index === activeDoc.mutatedParagraphIndex
                  ) {
                    return (
                      <p
                        key={index}
                        className="border border-signal/40 bg-signal/10 p-3.5 font-mono text-xs sm:text-sm text-signal leading-relaxed"
                      >
                        {activeDoc.mutatedParagraph}
                      </p>
                    );
                  }
                  return <p key={index}>{para}</p>;
                })}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-grid pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            <span className="flex items-center gap-1.5">
              <FileText className="h-3 w-3 text-signal" />
              END OF RECORD // {activeDoc.id}
            </span>
            <span>CHECKSUM: HALCYON-08</span>
          </div>
        </div>
      </div>
    </section>
  );
}
