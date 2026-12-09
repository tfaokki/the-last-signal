import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArchiveProvider, useArchive } from './context/ArchiveContext';
import BootSequence from './components/BootSequence';
import CinematicEffects from './components/CinematicEffects';
import TopNav from './components/TopNav';
import HeroOverview from './components/HeroOverview';
import ModuleWarnings from './components/ModuleWarnings';
import ModuleArchive from './components/ModuleArchive';
import ModuleSignal from './components/ModuleSignal';
import ModuleTerminal from './components/ModuleTerminal';
import ModuleGhost from './components/ModuleGhost';
import SecretDiagnosticModal from './components/SecretDiagnosticModal';
import GhostInterceptOverlay from './components/GhostInterceptOverlay';

function ArchiveShell() {
  const { introDone, activeModule, systemToast, setIntroDone } = useArchive();
  const stageRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stageRef.current || !introDone) return;

    gsap.fromTo(
      stageRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [activeModule, introDone]);

  const renderModule = () => {
    switch (activeModule) {
      case 'warnings':
        return <ModuleWarnings />;
      case 'archive':
        return <ModuleArchive />;
      case 'signal':
        return <ModuleSignal />;
      case 'terminal':
        return <ModuleTerminal />;
      case 'ghost':
        return <ModuleGhost />;
      default:
        return <HeroOverview />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030504] text-[#E6E6DC] animate-crt-flicker flex flex-col">
      <CinematicEffects />

      {!introDone && <BootSequence />}

      <TopNav />

      {/* Subtle System Toast for unlocked anomalies / signals */}
      {systemToast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-40 border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] shadow-lg ${
            systemToast.tone === 'amber'
              ? 'border-amber/60 bg-[#080D0A] text-amber'
              : 'border-signal/60 bg-[#080D0A] text-signal'
          }`}
        >
          {systemToast.label}
        </div>
      )}

      <main ref={stageRef} className="relative z-10 flex-1">
        {renderModule()}
      </main>

      <footer className="relative z-10 border-t border-grid bg-surface/80 py-3 px-4 sm:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <span>THE LAST SIGNAL // HALCYON SUBNET-09 ARCHIVE</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIntroDone(false)}
              className="hover:text-signal transition-colors"
            >
              REPLAY BOOT SEQUENCE
            </button>
            <span>1999–2003 MIRROR</span>
          </div>
        </div>
      </footer>

      <SecretDiagnosticModal />
      <GhostInterceptOverlay />
    </div>
  );
}

export default function App() {
  return (
    <ArchiveProvider>
      <ArchiveShell />
    </ArchiveProvider>
  );
}
