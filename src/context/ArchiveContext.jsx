import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { audioEngine } from '../utils/audioEngine';

const STORAGE_KEY = 'the_last_signal_state_v1';

const DEFAULT_SECRETS = {
  ghostTyped: false,
  logoClicks7: false,
  warningClue: false,
  terminalHiddenDoc: false,
  unusualStatusSeen: false,
  docMutatedViewed: false,
  finalFileUnlocked: false,
};

const TARGET_SIGNAL = { phase: 47, hum: 62, bleed: 19 };

const UNUSUAL_STATUS_MESSAGES = [
  'IT REMEMBERS YOUR KEYSTROKES',
  'SECTOR 07 IS WRITING TO BUFFER',
  'CLOCK DRIFT: -27 YEARS // 1999',
  'CHAIR 08 OCCUPIED // DO NOT TURN AROUND',
  'OBSERVER LEDGER UPDATED FOR 2026',
  'PACKET FROM 1999-11-17 03:14:09',
];

const WATCHING_STATES = ['STANDBY', 'OBSERVING', 'LISTENING', 'RECORDING'];

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const ArchiveContext = createContext(null);

export function ArchiveProvider({ children }) {
  const saved = useRef(loadSavedState()).current;

  const [skipIntroPref, setSkipIntroPref] = useState(saved?.skipIntroPref ?? false);
  const [introDone, setIntroDone] = useState(saved?.skipIntroPref ?? false);
  const [activeModule, setActiveModule] = useState(saved?.activeModule ?? 'overview');
  const [selectedDocId, setSelectedDocId] = useState(saved?.selectedDocId ?? 'DOC-01');
  const [readWarnings, setReadWarnings] = useState(saved?.readWarnings ?? []);
  const [readDocs, setReadDocs] = useState(saved?.readDocs ?? []);
  const [signalValues, setSignalValues] = useState(
    saved?.signalValues ?? { phase: 18, hum: 34, bleed: 71 }
  );
  const [signalAligned, setSignalAligned] = useState(saved?.signalAligned ?? false);
  const [operatorVerified, setOperatorVerified] = useState(saved?.operatorVerified ?? false);
  const [finalFileUnlocked, setFinalFileUnlocked] = useState(saved?.finalFileUnlocked ?? false);
  const [endingChoice, setEndingChoice] = useState(saved?.endingChoice ?? null);
  const [secrets, setSecrets] = useState({ ...DEFAULT_SECRETS, ...(saved?.secrets ?? {}) });

  const [audioEnabled, setAudioEnabled] = useState(false);
  const [diagnosticModalOpen, setDiagnosticModalOpen] = useState(false);
  const [ghostOverlayOpen, setGhostOverlayOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState('SECTOR 08 // READ-ONLY MIRROR');
  const [watchingState, setWatchingState] = useState('STANDBY');
  const [systemToast, setSystemToast] = useState(null);

  const logoClickCountRef = useRef(0);
  const logoClickTimerRef = useRef(null);
  const keyBufferRef = useRef('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((label, tone = 'signal') => {
    setSystemToast({ label, tone, id: Date.now() });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setSystemToast(null);
    }, 4500);
  }, []);

  const markSecret = useCallback(
    (key, message) => {
      setSecrets((prev) => {
        if (prev[key]) return prev;
        if (message) {
          showToast(message, 'amber');
        }
        return { ...prev, [key]: true };
      });
    },
    [showToast]
  );

  // Persist core progression in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          skipIntroPref,
          activeModule,
          selectedDocId,
          readWarnings,
          readDocs,
          signalValues,
          signalAligned,
          operatorVerified,
          finalFileUnlocked,
          endingChoice,
          secrets,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    skipIntroPref,
    activeModule,
    selectedDocId,
    readWarnings,
    readDocs,
    signalValues,
    signalAligned,
    operatorVerified,
    finalFileUnlocked,
    endingChoice,
    secrets,
  ]);

  // Signal lock detection
  useEffect(() => {
    if (
      signalValues.phase === TARGET_SIGNAL.phase &&
      signalValues.hum === TARGET_SIGNAL.hum &&
      signalValues.bleed === TARGET_SIGNAL.bleed
    ) {
      if (!signalAligned) {
        setSignalAligned(true);
        audioEngine.playSignalLockChord();
        showToast('SIGNAL RESTORED // CARRIER 47-62-19 LOCKED', 'signal');
      }
    }
  }, [signalValues, signalAligned, showToast]);

  // Secret #5: Occasional unusual status messages & WATCHING state shifts
  useEffect(() => {
    if (!introDone) return undefined;
    const interval = setInterval(() => {
      const roll = Math.random();
      if (roll < 0.38) {
        const msg =
          UNUSUAL_STATUS_MESSAGES[Math.floor(Math.random() * UNUSUAL_STATUS_MESSAGES.length)];
        setStatusMessage(msg);
        markSecret('unusualStatusSeen');
        setTimeout(() => {
          setStatusMessage(
            signalAligned
              ? 'CARRIER LOCKED // TRANSMISSION ACTIVE'
              : 'SECTOR 08 // READ-ONLY MIRROR'
          );
        }, 5500);
      }
      setWatchingState(
        WATCHING_STATES[Math.floor(Math.random() * WATCHING_STATES.length)]
      );
    }, 11000);

    return () => clearInterval(interval);
  }, [introDone, signalAligned, markSecret]);

  // Secret #1: Global typing of "GHOST" anywhere outside focused inputs
  const triggerGhostIntercept = useCallback(() => {
    audioEngine.playGhostSting();
    setGhostOverlayOpen(true);
    markSecret('ghostTyped', 'ANOMALY 01 // GHOST KEYWORD INTERCEPTED');
  }, [markSecret]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key.length !== 1) return;

      keyBufferRef.current = (keyBufferRef.current + e.key.toUpperCase()).slice(-5);
      if (keyBufferRef.current === 'GHOST') {
        keyBufferRef.current = '';
        triggerGhostIntercept();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerGhostIntercept]);

  const handleLogoClick = useCallback(() => {
    audioEngine.playRelayClick();
    logoClickCountRef.current += 1;
    if (logoClickTimerRef.current) clearTimeout(logoClickTimerRef.current);

    if (logoClickCountRef.current >= 7) {
      logoClickCountRef.current = 0;
      setDiagnosticModalOpen(true);
      markSecret('logoClicks7', 'ANOMALY 02 // HIDDEN DIAGNOSTIC SCREEN OPENED');
      return;
    }

    logoClickTimerRef.current = setTimeout(() => {
      logoClickCountRef.current = 0;
    }, 2400);
  }, [markSecret]);

  const toggleAudio = useCallback(() => {
    setAudioEnabled((prev) => {
      const next = !prev;
      audioEngine.setEnabled(next);
      return next;
    });
  }, []);

  const navigateModule = useCallback((mod) => {
    audioEngine.playRelayClick();
    setActiveModule(mod);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const markWarningRead = useCallback((id) => {
    setReadWarnings((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const openDocument = useCallback(
    (docId) => {
      audioEngine.playRelayClick();
      setSelectedDocId(docId);
      setActiveModule('archive');
      setReadDocs((prev) => (prev.includes(docId) ? prev : [...prev, docId]));
      if (docId === 'DOC-06' && signalAligned) {
        markSecret('docMutatedViewed', 'ANOMALY 06 // RECONSTRUCTED PHOTOGRAPH INSPECTED');
      }
    },
    [signalAligned, markSecret]
  );

  const selectDocInArchive = useCallback(
    (docId) => {
      audioEngine.playRelayClick();
      setSelectedDocId(docId);
      setReadDocs((prev) => (prev.includes(docId) ? prev : [...prev, docId]));
      if (docId === 'DOC-06' && signalAligned) {
        markSecret('docMutatedViewed', 'ANOMALY 06 // RECONSTRUCTED PHOTOGRAPH INSPECTED');
      }
    },
    [signalAligned, markSecret]
  );

  const unlockWarningClue = useCallback(() => {
    audioEngine.playGhostSting();
    markSecret('warningClue', 'ANOMALY 03 // STEALTH LOG FRAGMENT RECOVERED');
  }, [markSecret]);

  const unlockHiddenTerminalDoc = useCallback(() => {
    audioEngine.playSignalPulse(0.95);
    markSecret('terminalHiddenDoc', 'ANOMALY 04 // ORPHAN MIRROR DOC-08 RECOVERED');
  }, [markSecret]);

  const verifyOperator = useCallback(() => {
    audioEngine.playSignalLockChord();
    setOperatorVerified(true);
    showToast('OPERATOR IDENTITY CONFIRMED // T. WREN (#08-WREN)', 'signal');
  }, [showToast]);

  const unlockFinalFile = useCallback(() => {
    audioEngine.playSignalLockChord();
    setFinalFileUnlocked(true);
    markSecret('finalFileUnlocked', 'FILE 07 DECRYPTED // OBSERVER LEDGER EXPOSED');
  }, [markSecret]);

  const resetArchiveProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSkipIntroPref(false);
    setIntroDone(false);
    setActiveModule('overview');
    setSelectedDocId('DOC-01');
    setReadWarnings([]);
    setReadDocs([]);
    setSignalValues({ phase: 18, hum: 34, bleed: 71 });
    setSignalAligned(false);
    setOperatorVerified(false);
    setFinalFileUnlocked(false);
    setEndingChoice(null);
    setSecrets(DEFAULT_SECRETS);
    setDiagnosticModalOpen(false);
    setGhostOverlayOpen(false);
  }, []);

  const secretsCount = Object.values(secrets).filter(Boolean).length;

  return (
    <ArchiveContext.Provider
      value={{
        TARGET_SIGNAL,
        skipIntroPref,
        setSkipIntroPref,
        introDone,
        setIntroDone,
        activeModule,
        navigateModule,
        selectedDocId,
        selectDocInArchive,
        openDocument,
        readWarnings,
        markWarningRead,
        readDocs,
        signalValues,
        setSignalValues,
        signalAligned,
        operatorVerified,
        verifyOperator,
        finalFileUnlocked,
        unlockFinalFile,
        endingChoice,
        setEndingChoice,
        secrets,
        secretsCount,
        audioEnabled,
        toggleAudio,
        diagnosticModalOpen,
        setDiagnosticModalOpen,
        ghostOverlayOpen,
        setGhostOverlayOpen,
        triggerGhostIntercept,
        handleLogoClick,
        statusMessage,
        watchingState,
        systemToast,
        unlockWarningClue,
        unlockHiddenTerminalDoc,
        resetArchiveProgress,
      }}
    >
      {children}
    </ArchiveContext.Provider>
  );
}

export function useArchive() {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error('useArchive must be used within ArchiveProvider');
  return ctx;
}
