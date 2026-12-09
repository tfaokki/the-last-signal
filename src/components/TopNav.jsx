import React from 'react';
import { Volume2, VolumeX, Radio, Eye } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

const NAV_ITEMS = [
  { id: 'overview', label: 'ENTRY' },
  { id: 'warnings', label: '01 WARNINGS' },
  { id: 'archive', label: '02 ARCHIVE' },
  { id: 'signal', label: '03 SIGNAL' },
  { id: 'terminal', label: '04 CONSOLE' },
  { id: 'ghost', label: '05 OPERATOR' },
];

export default function TopNav() {
  const {
    activeModule,
    navigateModule,
    handleLogoClick,
    statusMessage,
    watchingState,
    signalAligned,
    audioEnabled,
    toggleAudio,
    secretsCount,
  } = useArchive();

  const isUnusualStatus =
    statusMessage !== 'SECTOR 08 // READ-ONLY MIRROR' &&
    statusMessage !== 'CARRIER LOCKED // TRANSMISSION ACTIVE';

  return (
    <header className="sticky top-0 z-40 border-b border-grid bg-[#030504]/95 backdrop-blur-sm">
      {/* Primary Top Bar */}
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left: Symbol + Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleLogoClick}
            title="ARCHIVE NODE 08"
            aria-label="The Last Signal archive emblem"
            className="group flex h-8 w-8 items-center justify-center border border-grid bg-panel hover:border-signal transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-signal transition-transform duration-300 group-hover:scale-105"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <rect x="3" y="3" width="18" height="18" />
              <circle cx="12" cy="12" r="3.5" />
              <line x1="12" y1="3" x2="12" y2="8.5" />
              <line x1="12" y1="15.5" x2="12" y2="21" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => navigateModule('overview')}
            className="text-left"
          >
            <div className="font-display text-xs sm:text-sm font-bold tracking-[0.16em] text-bone uppercase">
              THE LAST SIGNAL
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
              ARCHIVE INTERFACE // {secretsCount}/7 ANOMALIES
            </div>
          </button>
        </div>

        {/* Center: Dynamic System Status */}
        <div className="hidden lg:flex items-center gap-2 border border-grid bg-panel px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span
            className={`h-1.5 w-1.5 ${
              isUnusualStatus ? 'bg-critical animate-pulse' : 'bg-signal'
            }`}
          />
          <span className={isUnusualStatus ? 'text-critical' : 'text-ash'}>
            {statusMessage}
          </span>
        </div>

        {/* Right: Telemetry Indicators + Audio Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]">
          <div className="hidden sm:flex items-center gap-1.5 border border-grid bg-panel px-2.5 py-1 text-ash">
            <Radio className="h-3 w-3 text-signal" />
            <span>SIGNAL: 08</span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 border border-grid bg-panel px-2.5 py-1">
            <span className="text-muted">CORRUPTION:</span>
            <span className={signalAligned ? 'text-signal' : 'text-amber'}>
              {signalAligned ? 'CONTAINED' : 'ACTIVE'}
            </span>
          </div>

          <div
            className={`flex items-center gap-1.5 border px-2.5 py-1 transition-colors ${
              watchingState === 'RECORDING'
                ? 'border-critical/50 bg-critical/10 text-critical'
                : watchingState === 'LISTENING'
                ? 'border-amber/40 bg-amber/10 text-amber'
                : 'border-grid bg-panel text-ash'
            }`}
          >
            <Eye className="h-3 w-3" />
            <span>WATCHING: {watchingState}</span>
          </div>

          <button
            type="button"
            onClick={toggleAudio}
            aria-label={audioEnabled ? 'Mute archive audio' : 'Enable archive audio'}
            className={`flex items-center gap-1.5 border px-2.5 py-1 transition-colors ${
              audioEnabled
                ? 'border-signal bg-signal/15 text-bone'
                : 'border-grid bg-panel text-muted hover:text-bone'
            }`}
          >
            {audioEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-signal" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{audioEnabled ? 'AUDIO ON' : 'AUDIO OFF'}</span>
          </button>
        </div>
      </div>

      {/* Sub-bar: Module Switcher */}
      <nav
        aria-label="Archive Modules"
        className="border-t border-grid bg-surface/90 overflow-x-auto"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center">
            {NAV_ITEMS.map((item) => {
              const active = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateModule(item.id)}
                  className={`whitespace-nowrap border-r border-grid px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ${
                    active
                      ? 'bg-signal/15 text-bone border-b-2 border-b-signal'
                      : 'text-ash hover:bg-panel hover:text-bone'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="hidden xl:block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            MIRROR BUILD 2026.12 // TYPE &quot;GHOST&quot; TO INTERCEPT
          </div>
        </div>
      </nav>
    </header>
  );
}
