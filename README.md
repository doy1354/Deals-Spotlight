# Deals Spotlight (Homework)

## Run

## Node version (important)

This project uses Expo SDK 54 + Metro, which currently expects **Node 20.x**.
If you run with Node 22, you can get confusing runtime errors like:
- `Cannot find module './utils/env'`
- `Cannot find module 'metro-cache'`

Use Node **20.19.4** (see `.nvmrc` / `.node-version`), then do a clean install:

```bash
npm ci
npm start
```

Then open in Expo Go / emulator.

Common commands:

```bash
npm run android
npm run ios
npm run web
```

## What’s implemented

- **Deals list**: `app/(tabs)/deals-spotlight/index.tsx`
  - FlatList rendering title, price, discount %, and refurbed score
  - Sort (price / score, asc/desc) + filter (score ≥ preset) in a small bar
- **Deal details**: `app/deals-spotlight/[dealId].tsx`
  - Deep link-friendly route (`/deals-spotlight/:dealId`)
  - Shows additional fields (category, rating, description)
- **Analytics wrapper (mocked)**: `integrations/analytics/analytics.ts`
  - `deal_impression` tracked via `FlatList` viewability callback (deduped per session)
  - `deal_click` tracked on tap before navigation
- **Feature flag abstraction (mocked)**: `integrations/featureFlags/featureFlags.ts`
  - `showDealsSpotlight` controls whether the tab is visible
  - If deep-linked while disabled, screens show a friendly fallback

## Architecture decisions (and why)

- **Feature-first boundaries**: `features/dealsSpotlight/**` keeps UI, hooks, and domain logic co-located.
  - Route files in `app/**` stay tiny and just compose feature screens.
- **Pure logic extracted for testability**: `features/dealsSpotlight/logic/dealsListLogic.ts`
  - Sorting/filtering is a pure function (`selectDeals`) with a unit test.
- **Integration wrappers**: analytics + feature flags are modules the UI imports, not global SDKs.
  - Makes it straightforward to swap the implementation later without touching components.
- **Performance basics**: `FlatList` with memoized rows (`React.memo`) and viewability-based impressions.

## Tests

```bash
npm test
```

Example unit test: `features/dealsSpotlight/logic/dealsListLogic.test.ts`

## What I’d do next with more time

- Add request-level caching / retries (e.g., React Query) and proper loading skeletons
- Add e2e-ish navigation tests (detox) and analytics contract tests (assert payloads)
- Improve list item visuals (images, price formatting by locale, accessibility polish)
- Add experiment/rollout hooks (bucketing, exposure events, remote-config refresh)

## Rollout note (OTA vs store releases)

For safe rollout, I’d ship the feature behind the remote config flag **disabled by default** and deliver the code via **OTA (Expo Updates)** to validate crash-free sessions and analytics correctness quickly. Once metrics look healthy, gradually enable the flag (e.g., 1% → 10% → 50% → 100%) while monitoring latency, scroll performance, and conversion. A later **store release** can follow to update native dependencies (if needed) and to “bake in” the feature after the experiment stabilizes.


