# Advisor Availability

A listings page showing a collection of advisors, each with a **Call** and a
**Chat** action. Every action has two states — `Now` (active, clickable) and
`Later` (grayed out, disabled) — driven by the advisor's live availability.

Built with **React + Vite + TypeScript** and **SCSS**, no UI framework, so the
result matches the mock precisely and stays dependency-light. Light and dark
themes live as two token maps in `src/styles/_theme.scss`, emitted as CSS custom
properties — dark follows the OS setting and a header toggle overrides it
(persisted to `localStorage`).

## Features

- Fetches the advisor collection from `GET /listings`.
- Call and Chat buttons, each with active (`Call Now` / `Chat Now`) and
  disabled (`Call Later` / `Chat Later`) states.
- **Bonus:** availability is re-fetched every **30s** from
  `GET /advisor-availability?advisorId=…` and the button states update live.
- Light / dark themes: follows the OS preference, with a header toggle that
  persists the choice.
- Loading skeletons, an error state with retry, an online indicator, a click
  confirmation toast, keyboard focus styles, `prefers-reduced-motion` support,
  and a responsive layout down to mobile.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # type-check + production build
npm run preview  # serve the production build
```

## About the mock API

The challenge points at `https://demo2255213.mockable.io`. That mockable.io
account has since expired and now returns **404**, so the app defaults to local
fixtures (`src/data/mockAdvisors.ts`) that mirror the provided mock. To keep the
30s refresh demonstrable, the fallback flips each advisor's availability at
random on every poll — so you can watch the buttons change state.

The real integration is unchanged and one flag away. If the endpoints come back
online:

```bash
echo "VITE_USE_LIVE_API=true" > .env
npm run dev
```

`src/api/advisors.ts` then calls the documented endpoints directly.

## Structure

```
src/
  api/advisors.ts          fetchListings + fetchAvailability (live or fixtures)
  data/mockAdvisors.ts     local fallback data (mirrors the mock)
  hooks/
    useAdvisors.ts          load listings + poll availability every 30s
    useTheme.ts             light/dark state, synced to <html data-theme>
  components/
    AdvisorCard.tsx         one advisor row
    AvailabilityButton.tsx  Call/Chat button with its two states
    AdvisorCardSkeleton.tsx loading placeholder
    ThemeToggle.tsx         light/dark switch
  styles/
    _theme.scss             light + dark token maps + custom-property emitter
    global.scss             reset + base styles
  App.scss                  page + component styles (nested, uses the theme)
  App.tsx                   page shell, states, toast
  types.ts                  Advisor / AdvisorAvailability contracts
```

## Time taken

~45 minutes, including design pass and browser verification.
