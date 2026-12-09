# THE LAST SIGNAL — An Interactive Haunted Internet Archive

<img width="1913" height="1079" alt="изображение" src="https://github.com/user-attachments/assets/fed1f426-f082-4490-b32b-cbdae5a01846" />

An interactive digital mystery set across an abandoned 1999–2003 network archive rediscovered in 2026. Built with **React**, **Vite**, **Tailwind CSS**, **GSAP**, **Lucide React**, and **Web Audio API**.

## Tech Stack

- **React 18** + **Vite 7**
- **Tailwind CSS 3**
- **GSAP 3**
- **Lucide React**
- **Web Audio API** (synthesized ambient hum, CRT/relay clicks, and signal tuning feedback — off by default)

## 📸 SCREENSHOTS

<div align="center">

<table>
  <tr>
    <td width="50%" align="center">
      <img src="https://github.com/user-attachments/assets/d6772574-5142-4c0b-8135-f1daf36168fd" width="100%" alt="Archive"/>
      <br/>
      <sub>01 — ARCHIVE</sub>
    </td>
    <td width="50%" align="center">
      <img src="https://github.com/user-attachments/assets/050451e5-84a9-4101-b329-3f27b37d37b4" width="100%" alt="System"/>
      <br/>
      <sub>02 — SYSTEM</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="https://github.com/user-attachments/assets/4244c45a-243c-4e01-b882-706ab63843d5" width="100%" alt="Investigation"/>
      <br/>
      <sub>03 — INVESTIGATION</sub>
    </td>
    <td width="50%" align="center">
      <img src="https://github.com/user-attachments/assets/9049565a-a8db-46da-b6b9-ca81c81b5db6" width="100%" alt="Unknown Signal"/>
      <br/>
      <sub>04 — UNKNOWN SIGNAL</sub>
    </td>
  </tr>
</table>

</div>

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Archive Modules

- **Entry Overview**: Two-column archive console with system instructions, live signal telemetry, mirror diagnostics, and File 07 seal status.
- **01 — System Warnings**: Expandable incident advisories (`WARNING 001`–`005`) with subtle glitch effects and a hidden margin trace.
- **02 — The Archive**: Document viewer (`DOC-01`–`DOC-07` + hidden `DOC-08`) including a live `<canvas>` surveillance frame that reconstructs after carrier alignment.
- **03 — Signal Alignment**: Interactive `PHASE`, `HUM`, and `BLEED` demodulator with real-time `<canvas>` oscilloscope and SNR lock tracking.
- **04 — Autopsy Console**: Interactive terminal with command history (`ArrowUp`/`ArrowDown`), `Tab` autocomplete, clickable file links, and hidden commands.
- **05 — The Ghost Profile**: Operator dossier (`OP-08`), corrupted portrait `<canvas>`, timeline, identity verification gate, and `FILE 07` decryption.
