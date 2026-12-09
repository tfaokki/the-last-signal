import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Terminal as TerminalIcon } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { executeTerminalCommand, STANDARD_COMMANDS } from '../utils/terminalCommands';
import { audioEngine } from '../utils/audioEngine';

const INITIAL_OUTPUT = [
  { type: 'system', text: 'AUTOPSY CONSOLE v0.99 // HALCYON SUBNET-09' },
  { type: 'muted', text: 'Type `help` for available commands. Use ArrowUp/ArrowDown for history.' },
];

const QUICK_COMMANDS = ['help', 'status', 'scan', 'files', 'whoami', 'signal', 'decrypt'];

export default function ModuleTerminal() {
  const {
    signalValues,
    signalAligned,
    operatorVerified,
    finalFileUnlocked,
    secrets,
    openDocument,
    unlockFinalFile,
    triggerGhostIntercept,
    unlockHiddenTerminalDoc,
    navigateModule,
  } = useArchive();

  const [lines, setLines] = useState(INITIAL_OUTPUT);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (rawCmd) => {
    audioEngine.playRelayClick();
    const trimmed = rawCmd.trim();
    const promptLine = { type: 'prompt', text: `visitor@halcyon-08:~$ ${rawCmd}` };

    const result = executeTerminalCommand(
      rawCmd,
      {
        signalValues,
        signalAligned,
        operatorVerified,
        finalFileUnlocked,
        secrets,
      },
      {
        openDocument,
        unlockFinalFile,
        triggerGhostIntercept,
        unlockHiddenTerminalDoc,
      }
    );

    if (result.clear) {
      setLines(INITIAL_OUTPUT);
    } else {
      setLines((prev) => [...prev, promptLine, ...result.lines]);
    }

    if (trimmed) {
      setCmdHistory((prev) => [trimmed, ...prev]);
    }
    setHistoryIndex(-1);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const lower = input.trim().toLowerCase();
      if (!lower) return;
      const match = STANDARD_COMMANDS.find((c) => c.startsWith(lower));
      if (match) setInput(match);
    } else if (e.key.length === 1) {
      audioEngine.playKeyClick();
    }
  };

  const getLineColor = (type) => {
    switch (type) {
      case 'prompt':
        return 'text-bone font-medium';
      case 'system':
        return 'text-signal font-medium';
      case 'accent':
        return 'text-signal';
      case 'warn':
        return 'text-amber';
      case 'critical':
        return 'text-critical';
      case 'muted':
        return 'text-muted';
      default:
        return 'text-ash';
    }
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
            MODULE 04 // THE TERMINAL
          </div>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] text-bone">
            AUTOPSY CONSOLE.
          </h1>
        </div>

        <div className="border border-grid bg-panel px-4 py-2 font-mono text-xs text-ash">
          TTY08 // BAUD 9600 // <span className="text-signal">ACTIVE</span>
        </div>
      </div>

      <div
        className="border border-grid bg-[#030504] shadow-[0_0_40px_rgba(0,0,0,0.65)]"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-grid bg-panel px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
          <span className="flex items-center gap-2">
            <TerminalIcon className="h-3.5 w-3.5 text-signal" />
            HALCYON_KERNEL // /DEV/TTY08
          </span>
          <span className="text-muted">TAB: AUTOCOMPLETE</span>
        </div>

        {/* Output Buffer */}
        <div
          ref={scrollRef}
          className="h-[380px] sm:h-[440px] overflow-y-auto p-4 sm:p-6 font-mono text-xs sm:text-sm space-y-1.5"
        >
          {lines.map((line, idx) => (
            <div key={idx} className={`whitespace-pre-wrap break-words ${getLineColor(line.type)}`}>
              {line.docId ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openDocument(line.docId);
                  }}
                  className="text-left underline decoration-signal/40 underline-offset-4 hover:text-bone"
                >
                  {line.text}
                </button>
              ) : (
                line.text
              )}
            </div>
          ))}
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-grid bg-panel/70 px-4 py-3 font-mono text-xs sm:text-sm"
        >
          <span className="shrink-0 text-signal">
            <span className="hidden sm:inline">visitor@</span>halcyon-08:~$
          </span>
          <div className="relative flex flex-1 items-center">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="enter command (help, scan)..."
              aria-label="Autopsy console command input"
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-bone placeholder:text-muted/60 focus:outline-none"
            />
            {!input && (
              <span className="pointer-events-none ml-0.5 inline-block h-4 w-2 bg-signal animate-cursor" />
            )}
          </div>
          <button
            type="submit"
            className="border border-grid bg-void px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-bone hover:border-signal hover:text-signal"
          >
            EXEC
          </button>
        </form>

        {/* Quick Command Chips for Mobile & Discovery */}
        <div className="flex flex-wrap items-center gap-2 border-t border-grid bg-surface px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted mr-1">
            QUICK EXEC:
          </span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
              }}
              className="border border-grid bg-void px-2.5 py-1 font-mono text-[11px] text-ash hover:border-signal hover:text-signal transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
