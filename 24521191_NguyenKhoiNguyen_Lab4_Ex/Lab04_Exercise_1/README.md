# Lab 04 — Exercise 1.1: Performance & Resiliency Architectural Upgrades

**Course:** Web Application Development (MSIS207) — Lab 04  
**Student:** Nguyễn Khởi Nguyên — **MSSV:** 24521191  
**Project:** People Directory with React 19 Lazy Loading & Suspense  
**Workspace:** `24521191_NguyenKhoiNguyen_Lab4_Ex/Lab04_Exercise_1/`

---

## 1. Objectives & Overview

Exercise 1.1 focuses on architectural performance and UI resiliency upgrades in React 19:
- **Code Splitting & Dynamic Imports:** Loads `PersonDetail` asynchronously using `React.lazy(() => import('./components/PersonDetail.jsx'))`.
- **Suspense Boundary & Skeleton Fallback:** Uses `Suspense` with an accessible `PersonSkeleton` fallback during bundle download.
- **Layout Stability (CLS Prevention):** Both skeleton and actual detail panels share matching minimum dimensions (`min-height: 280px`) to prevent Cumulative Layout Shift (CLS).
- **Accessibility:** `PersonSkeleton` includes `aria-busy="true"` and `aria-live="polite"`. Reduced-motion query (`@media (prefers-reduced-motion: reduce)`) disables shimmer animations.
- **Mobile-first Responsive Layout:** Fluid grid adapting from 320px mobile viewports to desktop multi-column workspaces.

---

## 2. Scripts & Verification

```bash
# Development server
npm run dev

# Code linting
npm run lint

# Production build & chunk verification
npm run build
```

### Production Build Verification
`vite build` isolates `PersonDetail` into its own chunk:
- `dist/assets/PersonDetail-*.js` (~0.87 kB)
- `dist/assets/index-*.js` (~223.01 kB)
- Clean ESLint run (`0 errors, 0 warnings`).

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
