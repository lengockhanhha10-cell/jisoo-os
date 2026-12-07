# JISOO OS · Studio Edition

A standalone React + Vite + TypeScript desktop-style musician workspace.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Included

- Welcome screen, desktop shell, dock, launcher, control center and app windows
- JISOO & LISA player using the YouTube IFrame Player API
- Official video IDs configured for JISOO `FLOWER`, JISOO `earthquake`, and LISA `ROCKSTAR`
- Official-source link fallback for tracks without a verified embedded source
- Shared mini-player controls and provider-driven play/pause/progress state
- Audio interface and audio session settings demo panels
- MIDI demo manager
- Browser microphone recording using `getUserMedia` + `MediaRecorder`
- Recording session tracks and local project-name persistence
- Mixing controls, plugin catalogue, file/folder demo manager, sample catalogue
- System monitor, export gating, and security demo panels

## Important implementation boundaries

- YouTube embeds are subject to provider availability, geographic restrictions, account settings, browser permissions, and embedding policy. A configured video ID does not guarantee that YouTube will permit playback in every environment. The UI exposes an official source link and an error state.
- The audio interface, audio settings, MIDI device list, mixer effects, plugin host, resource monitor, and security permissions are explicitly demonstrations. A browser website cannot apply native hardware sample-rate/buffer settings or load arbitrary desktop VST/AU plugins.
- Microphone recording requests permission only after the Record button is clicked. Captured data is held in the current page session; a full multi-track DAW, persistent audio asset library, and audio export pipeline are not implemented in this starter build.
- The export panel does not offer fake downloads. It asks for real rendered audio data first.
- This is a functional prototype foundation, not a verified replacement for a professional DAW. Playlist editing, full queue manipulation, draggable/resizable window geometry, true Web MIDI event routing, and production-grade audio processing remain future implementation work.

## Music source references

- JISOO — FLOWER: https://www.youtube.com/watch?v=YudHcBIxlYw
- JISOO — earthquake: https://www.youtube.com/watch?v=2V6lvCUPT8I
- LISA — ROCKSTAR: https://www.youtube.com/watch?v=hbcGx4MGUMg
