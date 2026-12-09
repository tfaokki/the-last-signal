export const WARNINGS = [
  {
    id: 'WRN-001',
    code: 'WARNING 001',
    severity: 'AMBER',
    headline: 'DO NOT TRUST THE CLOCK.',
    timestamp: '1999-11-14 02:11:04 UTC',
    sector: 'SECTOR 01 // SYNC_DAEMON',
    summary:
      'System oscillator drifted +47 ms ahead of atomic reference during unscheduled packet bursts.',
    details: [
      'Between 01:40 and 02:11 UTC on November 14, 1999, every workstation attached to Subnet-09 logged incoming frames timestamped roughly 47 milliseconds before transmission.',
      'Calibration engineer J. Vance manually locked the carrier phase register to 47 to stabilize the buffer. The drift stopped, but the timestamps began counting backward for 11 seconds.',
      'ADVISORY: Do not synchronize this mirror with your local system clock. Keep PHASE locked to 47 when attempting carrier reconstruction.',
    ],
    corruptedFragment: 'SYNC_OFFSET=+47ms // DRIFT_PERSISTS_2026',
  },
  {
    id: 'WRN-002',
    code: 'WARNING 002',
    severity: 'AMBER',
    headline: 'THE ARCHIVE MAY RESPOND TO YOUR INPUT.',
    timestamp: '1999-11-15 19:03:52 UTC',
    sector: 'SECTOR 03 // TTY_BUFFER',
    summary:
      'Read-only memory sectors have exhibited unsolicited write-back behavior during interactive queries.',
    details: [
      'This copy was imaged onto write-protected magneto-optical media in December 2001. No writable storage should exist inside the runtime environment.',
      'Despite hardware write-locks, terminal sessions occasionally receive output lines not present in the original binary index. Keystrokes outside the console may also be intercepted by the background listener.',
      'NOTE: The system recognizes direct invocation of the operator designation ("GHOST") across any active panel.',
    ],
    corruptedFragment: 'TTY_ECHO: WE CAN HEAR THE KEYBOARD',
  },
  {
    id: 'WRN-003',
    code: 'WARNING 003',
    severity: 'CRITICAL',
    headline: 'IF YOU HEAR YOUR NAME, DISCONNECT.',
    timestamp: '1999-11-16 03:14:09 UTC',
    sector: 'SECTOR 05 // AUDIO_DEMOD',
    summary:
      'Narrowband voice synthesis detected inside carrier noise floor below 65 Hz.',
    details: [
      'During overnight tape capture (Tape 04-B), acoustic monitoring picked up phonetic patterns embedded inside the 62 Hz sub-carrier hum.',
      'Two researchers reported hearing familiar syllables spoken with the cadence of their own voices immediately before modem drop. Hardware inspection showed no connected microphone.',
      'If the demodulator isolates personal identifiers during playback, terminate power at the wall breaker—do not use soft shutdown.',
    ],
    hasHiddenClue: true,
    hiddenClueLabel: '0x08::LISTEN',
    hiddenClueReveal: {
      title: 'RECOVERED SUB-HEADER // [INVISIBLE_LINK_03]',
      body: 'Embedded in the margin of Warning 003: "Terminal 08 operator did not evacuate on Nov 17. He left a 2003 mirror command inside the autopsy console: type `mirror` to pull the orphaned log. His surname is on the tape reel: WREN."',
    },
    corruptedFragment: 'PHONEME_MATCH: [REDACTED] // DO NOT ANSWER',
  },
  {
    id: 'WRN-004',
    code: 'WARNING 004',
    severity: 'CRITICAL',
    headline: 'DO NOT OPEN FILE 07.',
    timestamp: '1999-11-17 04:00:00 UTC',
    sector: 'SECTOR 07 // VAULT_SEAL',
    summary:
      'File 07 is not a static record. Decryption requires verified signal alignment and operator resolution.',
    details: [
      'After the disappearance of Station 08 on November 17, 1999, an automated watchdog sealed Sector 07 behind a three-channel carrier key (PHASE / HUM / BLEED) and operator identity verification.',
      'Partial checksum analysis in 2003 indicated File 07 grows by approximately 4 kilobytes every time an external host connects to the mirror—even though the archive has had no upstream network since 2003.',
      'Do not attempt decryption unless you accept attribution in the permanent access ledger.',
    ],
    corruptedFragment: 'VAULT_STATE: WAITING_FOR_OBSERVER',
  },
  {
    id: 'WRN-005',
    code: 'WARNING 005',
    severity: 'MUTED',
    headline: 'RESIDUAL CARRIER DETECTED IN UNALLOCATED MEMORY.',
    timestamp: '2003-04-02 23:58:11 UTC',
    sector: 'SECTOR 08 // ORPHAN_MIRROR',
    summary:
      'Automated parity sweep from a 2003 university mirror captured an active socket on port 08.',
    details: [
      'Four years after Subnet-09 was decommissioned and physically dismantled, a routine tape migration at an archival node recorded an active handshake lasting 19 seconds.',
      'Only one packet was logged before the port vanished: a single monochrome frame and a string reading "STILL LISTENING."',
    ],
    corruptedFragment: 'PING 127.0.0.8 :: 0% LOSS :: RTT 19ms',
  },
];
