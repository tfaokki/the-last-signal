export const GHOST_PROFILE = {
  designation: 'OP-08 // UNIT-08',
  resolvedName: 'THOMAS WREN',
  acceptedInputs: ['WREN', 'THOMAS WREN', 'OP-08', '08-WREN', 'T. WREN'],
  role: 'Night-Shift Systems Operator (Unscheduled)',
  badgeId: '#08-WREN',
  lastKnownConnection: '1999-11-17 03:14:09 UTC (Echoed 2003-04-02 / 2026-12-09)',
  originNode: '10.0.8.8 // TERMINAL 08 (ROOM C)',
  transcriptQuote:
    '"The signal was never coming from outside Subnet-09. It was an echo bouncing back from whoever opens the archive last."',
  activityHistory: [
    {
      date: '1999-09-04 18:00 UTC',
      event: 'Thomas Wren reassigned from Room C. Badge #08 surrendered to Security Locker.',
      status: 'ARCHIVED',
    },
    {
      date: '1999-11-14 01:12 UTC',
      event: 'Unassigned IP 10.0.8.0 initiates +47ms offset packets into Subnet-09.',
      status: 'ANOMALY',
    },
    {
      date: '1999-11-15 02:44 UTC',
      event: 'Badge #08-WREN logs in at Terminal 08 while physical badge sits in locked drawer.',
      status: 'CRITICAL',
    },
    {
      date: '1999-11-17 03:14 UTC',
      event: 'Last audio frame captured. Three researchers vanish. Terminal 08 remains powered.',
      status: 'CRITICAL',
    },
    {
      date: '2003-04-02 23:58 UTC',
      event: '19-second handshake logged at dormant mirror node: "STILL LISTENING."',
      status: 'ECHO',
    },
    {
      date: '2026-12-09 LIVE',
      event: 'Archive accessed by external visitor. Observer ledger appended.',
      status: 'ACTIVE',
    },
  ],
  corruptedMetadata: [
    'CRC32: 0x47621908 [MISMATCH]',
    'KEYSTROKE_CADENCE: 38 WPM // ZERO BACKSPACE',
    'BIOMETRIC_HASH: 99.4% MATCH TO CURRENT SESSION TIMING',
    'RESIDUAL_CARRIER: 47° / 62 Hz / 19 ch',
  ],
};
