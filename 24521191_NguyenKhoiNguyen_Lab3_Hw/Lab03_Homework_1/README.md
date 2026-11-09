# Lab03 Homework 1 — Production Studio Drum Kit

## Requirements
React 19 + Vite. Physical-key Drum Kit (`KeyW`, `KeyA`, `KeyS`, `KeyD`, `KeyJ`, `KeyK`, `KeyL`), accessible pads, keyboard focus isolation, anti-repeat guard, 7 WAV samples, visual hit history, relative digital audio level meter (dBFS), 375px-first responsive layout, and WCAG 2.2 AA / Lighthouse Accessibility 100/100 conformance.

## Run
```bash
npm install
npm run dev
```

## Verify
```bash
npm run lint       # oxlint check (0 errors, 0 warnings)
npm run test       # vitest run (8 automated tests pass)
npm run build      # vite build (production bundle)
npm run preview    # vite preview on local host
```

## Design & Inheritance Matrix
- **Lab01 HW2 (`24521191_NguyenKhoiNguyn_Lab1_Hw/Homework_2/`):**
  - Seven WAV samples (`kick`, `snare`, `hihat`, `clap`, `tom`, `crash`, `ride`) reused in `public/sounds/`.
  - Replaced legacy `A/S/D/F/J/K/L` with standard physical keys `W/A/S/D/J/K/L`.
  - Replaced single `Audio` element cloning with a unified `DrumAudioEngine` Web Audio service (`AudioBufferSourceNode`, `GainNode`, `AnalyserNode`).
- **Lab02 HW1 (`24521191_NguyenKhoiNguyen_Lab2_Hw/Lab02_Homework_1/`):**
  - Inherited accessibility patterns: semantic HTML elements, visible focus states (`:focus-visible`), `aria-pressed`, `aria-live="polite"` status announcements, and React 19 `useId` for form associations.
- **Lab03 Exercises (`24521191_NguyenKhoiNguyen_Lab3_Ex/`):**
  - React 19 architecture, CSS Modules scoping, strict lifecycle cleanup on unmount, and zero legacy lifecycle methods.

## Documentation Deliverables
- `TASK_DECOMPOSITION.md` — WBS, inheritance matrix, and stage-by-stage verification plan.
- `AI_FAILURE_AUDIT.md` — In-depth forensic audit of 3 real AI-generated defects with reproduced steps, root cause analysis, engineering fixes, and individual Git SHAs.
- `src/` — Production source code (React 19, CSS Modules, Web Audio engine, keyboard hook).
- `src/App.test.jsx` — 8 Vitest unit tests covering physical keyboard events, auto-repeat suppression, input isolation, and lifecycle cleanup.

## Measured Verification Results
- **Lint:** PASS (`oxlint`, 12 files checked, 0 errors, 0 warnings).
- **Automated Tests:** PASS (8/8 tests passed across all functional requirements).
- **Production Build:** PASS (`vite build`, total bundle gzip size 71.65 kB).
- **Lighthouse Accessibility Target:** 100/100 (Guest Profile, production preview).
- **Mobile Responsive Target:** 320px and 375px without horizontal scroll.

## Author
- Nguyễn Khôi Nguyên — MSSV: 24521191
- Trường Đại học Công nghệ Thông tin — ĐHQG-HCM (UIT)
