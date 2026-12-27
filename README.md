# FocusNest 🌿

A quiet home for deep work. FocusNest combines a deadline-based Pomodoro timer, personalized sessions, an original stereo binaural audio engine, independent ambient layers, and private on-device focus history.

## Try it live

**[🌿 Try FocusNest — open the web app](https://focusnest-preview.carveddish16.chatgpt.site)**

Free to try in your browser. No sign-up or installation required. Your focus history stays on your device.

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000. No account, backend or API keys needed.

## Features

- 25/5/15-minute Pomodoro sessions, 50/60/90-minute focus presets and custom 1–180 minute durations.
- Accurate wall-clock countdown even when the tab is backgrounded; pause, resume, reset and next-break suggestions.
- Original 200 Hz left / 240 Hz right sine carriers (40 Hz binaural frequency difference). Use stereo headphones at a comfortable, low volume. This is not a medical treatment and no cognitive benefit is guaranteed.
- Independently mix procedural rain, ocean, forest-like filtered noise and brown noise, with smooth audio gain changes. No copyrighted music or external tracks.
- Daily minutes, completed sessions and streaks, with local device storage; no sync or telemetry.
- Responsive, accessible controls, light/dark themes and distraction-free mode.

## Verification

```bash
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

GitHub Actions runs the same checks. Static export builds into `out/`, ready for static hosting or Vercel. The existing live domain is not modified by this repository; attach it only after preview review and deployment approval.
