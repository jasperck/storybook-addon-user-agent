# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Storybook 10 addon that provides a user-agent switcher panel, allowing developers to preview component rendering under different browser user-agent strings. Overrides `navigator.userAgent` in the Storybook preview iframe.

## Build

```bash
npm install
npm run build      # clean dist/ then bundle with tsup (ESM-only)
```

No test suite or linter is configured.

## Architecture

ESM-only addon built with tsup. Four entry points defined in `tsup.config.ts`:

- **`src/manager.tsx`** — Registers the addon panel with Storybook and contains the `UASwitcher` React component. Uses `storybook/manager-api` and `storybook/components`.
- **`src/preset.ts`** — Exports `managerEntries()` so Storybook loads the manager bundle. Root `preset.js` re-exports from `dist/preset.js`.
- **`src/index.ts`** — Public API: exports `UA_LIST`, `DEFAULT_UA`, and `UAEntry` type.
- **`src/preview.ts`** — Preview annotations entry point (placeholder for future use).

### Key module

- **`src/constants.ts`** — Addon IDs, event names, the `UAEntry` type, predefined `UA_LIST` map, and `DEFAULT_UA`.

### How UA switching works

1. User selects a UA from the panel dropdown
2. `UASwitcher` creates a `<script>` that overrides `navigator.userAgent` via `Object.defineProperty`
3. Script is injected into the Storybook preview iframe's `<head>`
4. `FORCE_RE_RENDER` event is emitted to re-render the current story

### Dependencies

`storybook` and `react` are externalized — provided by the consuming Storybook project.
