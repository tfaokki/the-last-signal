import { DOCUMENTS, HIDDEN_DOCUMENT_08 } from '../data/documents';

export const STANDARD_COMMANDS = [
  'help',
  'status',
  'scan',
  'files',
  'open',
  'history',
  'whoami',
  'signal',
  'decrypt',
  'ghost',
  'clear',
];

export function executeTerminalCommand(rawInput, state, actions) {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { lines: [] };
  }

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(' ').toUpperCase();

  const allDocs = state.secrets.terminalHiddenDoc
    ? [...DOCUMENTS, HIDDEN_DOCUMENT_08]
    : DOCUMENTS;

  switch (cmd) {
    case 'help':
      return {
        lines: [
          { type: 'system', text: 'AUTOPSY CONSOLE // AVAILABLE COMMANDS:' },
          { type: 'muted', text: '  help        - display command index' },
          { type: 'muted', text: '  status      - query mirror & corruption telemetry' },
          { type: 'muted', text: '  scan        - inspect memory sectors for hidden payloads' },
          { type: 'muted', text: '  files       - list recovered archive documents' },
          { type: 'muted', text: '  open <id>   - mount document in viewer (e.g. open DOC-01)' },
          { type: 'muted', text: '  history     - print 1999-2003 network activity log' },
          { type: 'muted', text: '  whoami      - query active session identity' },
          { type: 'muted', text: '  signal      - read carrier phase/hum/bleed telemetry' },
          { type: 'muted', text: '  decrypt     - attempt File 07 vault decryption' },
          { type: 'muted', text: '  ghost       - invoke operator intercept subroutine' },
          { type: 'muted', text: '  clear       - purge terminal display buffer' },
        ],
      };

    case 'clear':
      return { clear: true, lines: [] };

    case 'whoami':
      if (state.operatorVerified) {
        return {
          lines: [
            { type: 'accent', text: 'IDENTITY: OBSERVER [LOGGED BY ARCHIVE]' },
            { type: 'text', text: 'OPERATOR LINK: THOMAS WREN (#08-WREN)' },
            { type: 'text', text: 'LOCATION: INSIDE SECTOR 08 MIRROR' },
          ],
        };
      }
      return {
        lines: [
          { type: 'text', text: 'IDENTITY: UNKNOWN' },
          { type: 'text', text: 'ACCESS LEVEL: VISITOR' },
          { type: 'text', text: 'LOCATION: OUTSIDE THE ARCHIVE' },
        ],
      };

    case 'status':
      return {
        lines: [
          { type: 'system', text: 'NODE: HALCYON-SUBNET-09 // MIRROR 2026' },
          {
            type: state.signalAligned ? 'accent' : 'warn',
            text: `SIGNAL LOCK: ${state.signalAligned ? 'RESTORED (47 / 62 / 19)' : 'UNALIGNED'}`,
          },
          {
            type: state.signalAligned ? 'accent' : 'critical',
            text: `CORRUPTION: ${state.signalAligned ? 'CONTAINED' : 'ACTIVE'}`,
          },
          {
            type: 'text',
            text: `OPERATOR STATUS: ${state.operatorVerified ? 'VERIFIED (T. WREN)' : 'UNRESOLVED'}`,
          },
          {
            type: 'text',
            text: `FILE 07 VAULT: ${state.finalFileUnlocked ? 'DECRYPTED' : 'SEALED'}`,
          },
          {
            type: 'muted',
            text: `ANOMALY DISCOVERIES: ${Object.values(state.secrets).filter(Boolean).length}/7`,
          },
        ],
      };

    case 'scan':
      return {
        lines: [
          { type: 'system', text: 'SCANNING MEMORY SECTORS...' },
          {
            type: 'text',
            text: `${state.secrets.terminalHiddenDoc ? '8' : '7'} FILES RECOVERED.`,
          },
          {
            type: state.finalFileUnlocked ? 'accent' : 'warn',
            text: state.finalFileUnlocked
              ? 'VAULT SECTOR 07 DECRYPTED. ALL PRIMARY SECTORS MAPPED.'
              : '1 FILE REMAINS HIDDEN. (RESIDUAL ECHO DETECTED ON 2003 MIRROR)',
          },
          ...(!state.secrets.terminalHiddenDoc
            ? [
                {
                  type: 'muted',
                  text: 'HINT: UNINDEXED PACKET ON PORT 08 RESPONDS TO `mirror` OR `listen`.',
                },
              ]
            : []),
        ],
      };

    case 'files':
      return {
        lines: [
          { type: 'system', text: 'INDEXED ARCHIVE RECORDS:' },
          ...allDocs.map((doc) => ({
            type: doc.id === 'DOC-07' && !state.finalFileUnlocked ? 'critical' : 'text',
            text: `  ${doc.id}  | ${doc.recoveryDate} | ${doc.title}${
              doc.id === 'DOC-07' && !state.finalFileUnlocked ? ' [LOCKED]' : ''
            }`,
            docId: doc.id,
          })),
          { type: 'muted', text: 'TIP: Type `open DOC-01` or click any record above.' },
        ],
      };

    case 'open': {
      if (!arg) {
        return {
          lines: [{ type: 'warn', text: 'USAGE: open <DOC-01..DOC-07>' }],
        };
      }
      const normalized = arg.startsWith('DOC-')
        ? arg
        : arg.startsWith('FILE')
        ? arg.replace(/^FILE\s*0?/, 'DOC-0')
        : `DOC-${arg.padStart(2, '0')}`;
      const match = allDocs.find((d) => d.id === normalized);
      if (!match) {
        return {
          lines: [{ type: 'critical', text: `ERROR: RECORD "${arg}" NOT FOUND IN INDEX.` }],
        };
      }
      actions.openDocument(match.id);
      return {
        lines: [
          { type: 'accent', text: `MOUNTING ${match.id} (${match.title}) IN ARCHIVE VIEWER...` },
        ],
      };
    }

    case 'history':
      return {
        lines: [
          { type: 'system', text: 'RECOVERED NETWORK HISTORY [1999–2003]:' },
          { type: 'text', text: '  1999-11-14 01:12  UNROUTED CARRIER FROM 10.0.8.0 (+47ms DRIFT)' },
          { type: 'text', text: '  1999-11-15 02:44  BADGE #08-WREN AUTH AT EMPTY TERMINAL 08' },
          { type: 'text', text: '  1999-11-15 03:14  TAPE 04-B CAPTURES 62HZ VOICE ANOMALY' },
          { type: 'text', text: '  1999-11-16 22:19  19 LOOPBACK BLEED CHANNELS ISOLATED' },
          { type: 'critical', text: '  1999-11-17 06:30  STATION 08 PERSONNEL UNACCOUNTED FOR' },
          { type: 'warn', text: '  2003-04-02 23:58  ORPHAN MIRROR PING: "STILL LISTENING."' },
          { type: 'accent', text: `  ${new Date().toISOString().slice(0, 10)} LIVE  CURRENT SESSION ATTACHED TO ARCHIVE` },
        ],
      };

    case 'signal':
      return {
        lines: [
          { type: 'system', text: 'CARRIER DEMODULATOR TELEMETRY:' },
          {
            type: 'text',
            text: `  PHASE: ${String(state.signalValues.phase).padStart(2, '0')} | HUM: ${String(
              state.signalValues.hum
            ).padStart(2, '0')} | BLEED: ${String(state.signalValues.bleed).padStart(2, '0')}`,
          },
          {
            type: state.signalAligned ? 'accent' : 'warn',
            text: state.signalAligned
              ? '  STATUS: CARRIER LOCKED. UNKNOWN TRANSMISSION DECODED -> T. WREN // NODE-08.'
              : '  STATUS: UNLOCKED. REFERENCE CLUES EMBEDDED IN WARNING 001 & FILES 01/03/04.',
          },
        ],
      };

    case 'decrypt': {
      if (!state.signalAligned) {
        return {
          lines: [
            { type: 'critical', text: 'DECRYPTION ABORTED: CARRIER SIGNAL UNALIGNED.' },
            { type: 'muted', text: 'Align PHASE, HUM, and BLEED in Module 03 before retrying.' },
          ],
        };
      }
      if (!state.operatorVerified) {
        return {
          lines: [
            { type: 'warn', text: 'SIGNAL KEY VALID, BUT OPERATOR SIGNATURE UNVERIFIED.' },
            { type: 'muted', text: 'Verify the operator identity in Module 05 (The Ghost Profile).' },
          ],
        };
      }
      actions.unlockFinalFile();
      return {
        lines: [
          { type: 'accent', text: 'DECRYPTING FILE 07...' },
          { type: 'accent', text: 'CHECKSUM ACCEPTED. VAULT SECTOR 07 UNLOCKED.' },
          { type: 'text', text: 'Opening final record in Ghost Profile / Archive...' },
        ],
      };
    }

    case 'ghost':
      actions.triggerGhostIntercept();
      return {
        lines: [
          { type: 'critical', text: 'OVERRIDE ACCEPTED // INVOKING OP-08 INTERCEPT...' },
        ],
      };

    // Secret #4: Hidden commands revealing DOC-08
    case 'mirror':
    case 'listen':
    case 'echo':
    case '2003': {
      const firstDiscovery = !state.secrets.terminalHiddenDoc;
      actions.unlockHiddenTerminalDoc();
      return {
        lines: [
          { type: 'accent', text: 'MOUNTING ORPHAN MIRROR [2003-04-02 23:58:11 UTC]...' },
          {
            type: 'text',
            text: firstDiscovery
              ? 'NEW RECORD EXTRACTED -> DOC-08: MIRROR_2003_ECHO.log'
              : 'DOC-08: MIRROR_2003_ECHO.log ALREADY MOUNTED IN ARCHIVE.',
          },
          {
            type: 'warn',
            text: 'PAYLOAD EXCERPT: "MY NAME IS THOMAS WREN. EVERY TIME SOMEONE OPENS THIS ARCHIVE, THE CLOCK RESETS TO THEIR YEAR."',
          },
          { type: 'muted', text: 'Type `open DOC-08` to read the complete 2003 echo.' },
        ],
      };
    }

    case 'wren':
    case 'thomas':
      return {
        lines: [
          { type: 'warn', text: 'BADGE #08-WREN RECOGNIZED.' },
          { type: 'text', text: 'Submit "WREN" or "THOMAS WREN" inside Module 05 to verify operator identity.' },
        ],
      };

    default:
      return {
        lines: [
          {
            type: 'critical',
            text: `COMMAND NOT RECOGNIZED: "${trimmed}". Type \`help\` for available routines.`,
          },
        ],
      };
  }
}
