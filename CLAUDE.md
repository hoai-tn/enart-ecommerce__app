# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Expo (SDK 54) + React Native cross-platform app (iOS, Android, Web) for an Tech e-commerce application. Built with React 19, TypeScript (strict mode), and Expo Router for file-based navigation.

## Commands

- `npm start` — Start Expo dev server
- `npm run ios` / `npm run android` / `npm run web` — Platform-specific dev
- `npm run lint` — ESLint with expo config

No test runner is currently configured.

## Architecture

### Routing (Expo Router)

File-based routing lives in `app/`. Route groups use parentheses (e.g., `(tabs)/`). Typed routes are enabled (`experiments.typedRoutes` in app.json).

- `app/_layout.tsx` — Root Stack wrapped in PaperProvider + ThemeProvider
- `app/(tabs)/_layout.tsx` — Bottom tab navigator (Home, Explore)
- `app/modal.tsx` — Modal screen (stack presentation)

### Key Directories

- `components/` — Reusable components; `components/ui/` for primitives (icons, collapsible)
- `hooks/` — Custom hooks (color scheme, theme colors)
- `constants/theme.ts` — Color palette (light/dark) and platform-specific font definitions

### Import Alias

`@/*` maps to project root (`./`). Use `@/components/...`, `@/hooks/...`, `@/constants/...`.

### Theming

Light/dark mode via `useColorScheme()` hook (with web-specific implementation in `use-color-scheme.web.ts`). Theme-aware components: `ThemedText`, `ThemedView`. Colors defined in `constants/theme.ts`.

### Platform-Specific Files

Uses `.ios.tsx` / `.web.ts` suffix convention for platform variants (e.g., `icon-symbol.ios.tsx`, `use-color-scheme.web.ts`).

### UI Library

React Native Paper (`react-native-paper`) is available via `PaperProvider` in the root layout. Use Paper components for Material Design UI elements.

### Images

Use `expo-image` (`Image` from `expo-image`) instead of React Native's built-in `Image` component.

### Icons

SF Symbols on iOS (`expo-symbols`), MaterialIcons fallback on Android/web. Wrapped in `IconSymbol` component. New icon names must be added to the `MAPPING` object in `components/ui/icon-symbol.tsx`.

### Naming Conventions

Files use `kebab-case` (e.g., `themed-text.tsx`, `use-color-scheme.ts`). Components use `PascalCase` exports, hooks use `camelCase` with `use` prefix.

## Key Configurations

- **React Compiler**: Enabled (`experiments.reactCompiler` in app.json)
- **New Architecture**: Enabled (`newArchEnabled` in app.json)
- **Web output**: Static mode via expo-router
- **VS Code**: Auto-fix, organize imports, and sort members on save
