# Map Data & State Contracts — first implementation increment (M20/M28)

This is the engine-neutral foundation, not a finished workspace integration. It has no DOM, Leaflet, Canvas or network dependency. Host owns real transport, data, permissions, time source and freshness policy. The reference provider is local and fictional. No new spatial sizes or visual defaults.

## Provider

`maps/data-state.js` exposes `UMDSMapDataState.create({provider, initialSnapshot, now, staleAfterMs})` (CommonJS or browser script). Provider must implement `load({signal, requestId, reason})` and return a promise or snapshot. Reason is initial, refresh or retry. Pass signal through host transport. A host may reject with code offline to classify connectivity; other failures are error. No raw provider error messages are exposed to the UI. Snapshot:

```js
{
  objects: [{id: "A", lat: 0, lng: 0, title: "Object A"}],
  observedAt: "2026-11-30T12:45:00Z",
  completeness: "complete", // or partial
  stale: false // optional host stale flag
}
```

IDs must be nonempty unique strings; geographic coordinates must be finite and in range, zero is valid. Other object fields are structured-cloneable host data and not interpreted. observedAt is required with timezone and normalized to UTC. The controller copies received data and returned state; validation failure does not replace the previous snapshot. A partial response is a distinct accepted snapshot, not an instruction to merge arbitrary domain data. lastComplete retains the last complete snapshot; the host/next workspace integration decides how to present missing subsets. A partial response with zero objects is not a successful complete empty response.

## Lifecycle

- `load()`, `refresh()`, `retry()`, or `request({reason, supersede})`: requests deduplicate while pending unless supersede is explicitly true. New request aborts prior one; stale responses cannot commit even if the provider ignores abort.
- `getState()` returns detached snapshot with independent phase, availability, completeness and freshness plus derived status. Status prioritizes loading/error/offline, then partial/stale/empty/ready. Errors preserve last accepted snapshot, last complete snapshot and last successful receipt timestamp. No data is distinct from known empty data.
- `lastAttemptAt` and `lastSuccessAt` are receipt-side clock timestamps; snapshot observedAt is provider-side data time. Seed data does not fabricate a successful request.
- `staleAfterMs` is optional and disabled by default; host may mark snapshot stale directly. The state derives freshness against injected epoch-millisecond clock; `recheckFreshness()` publishes current state when host scheduling calls it. There is deliberately no background polling/timer.
- `subscribe(listener)` observes changes; returns unsubscribe. Read initial state via getState(). `cancel()` cancels pending work; `destroy()` is idempotent and aborts pending requests, removes observers and rejects further work via destroyed outcome. Each controller is independent. No viewport operations.
- A request resolves with outcome success/error/offline/cancelled/destroyed; read the actual state using getState(). Observer errors are isolated.

## Local reference and QA

`maps/reference-provider.js` exposes `UMDSMapReferenceProvider.create({fixture, steps, delayMs})`. Each scripted step can supply snapshot, error (offline or error), and delayMs; after the script the fictional fixture is returned. Aborts cancel the mock timer. No endpoints, randomness, or production records.

Unit coverage: request deduplication, supersession, ignored late responses, last-good data, offline/error, complete empty versus partial, timestamps, zero coordinates, stale thresholds, cancellation, destruction, per-instance isolation, invalid snapshot and scripted retry. Existing Map static job executes tests/maps.test.cjs and checks syntax. Browser and UI integration remain subsequent work; no claim that M20/M28 are complete. Before integrating, verify PR #12 CI and merge, then connect provider to workspace with nonblocking states, Retry, freshness and coherent object reconciliation without implicit fit/reset or weakened spatial checks.
