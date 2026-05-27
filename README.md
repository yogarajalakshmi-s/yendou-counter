# Yendou Counter

A TypeScript React counter app built as a take-home assignment.

## Getting started

```bash
npm install
npm run dev
```

Open the URL shown in your terminal (Usually http://localhost:5173).

## Features

- Click **+1** / **-1** to increment or decrement
- Press **+**, **−**, or **r** on your keyboard (hover buttons to see hints)
- Counter turns red when negative
- Toast notification on every action - deduped on rapid clicks

## Stack

| Tool | Version | Why |
|---|---|---|
| Vite | 5 | Fast HMR, minimal config |
| React | 18 | Concurrent features |
| TypeScript | 5 strict | Catches mistakes at compile time |
| Chakra UI | 2 | Design system + useToast |
| framer-motion | 11 | Toast + number animations |

## Architecture

```
src/
├── context/
│   └── CounterContext.tsx   # Global state: CounterProvider + useCounter
├── hooks/
│   └── useCounter.ts        # Re-export for clean import paths
├── components/
│   ├── Counter.tsx          # UI: buttons, keyboard handler, toast trigger
│   ├── CounterToast.tsx     # Custom toast matching Figma spec
│   └── CheckCircleIcon.tsx  # SVG icon (brand green #74C898)
├── App.tsx                  # Layout, animated title, pulse dot
└── main.tsx                 # Entry: ChakraProvider + CounterProvider
```

## Design decisions

**`count + 1` in toast** - `increment()` calls `setState` which is async. The toast render callback captures the stale `count`, so we pass `count + 1` explicitly.

**Gradient border** - `border-image` breaks with `border-radius`. Border is rendered via a `::before` pseudo-element using a CSS mask composite trick instead.

**Toast dedup** - rapid clicks call `toast.update()` if the toast is already active, preventing a stack of toasts building up.

**`useCallback` on all actions** - keeps referential equality stable so memoized children won't re-render unnecessarily.