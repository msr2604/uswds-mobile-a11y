# 3 · Two character counts share one timer ⏱️

**When two counters change within 1.2 seconds, the first one's screen reader message is never updated.**

The visible text is right. Only the hidden text for screen readers goes stale.

## Why

USWDS waits 1.2 s after typing before it updates the screen reader message. That wait is one function for the **whole page**, not one per field (`packages/usa-character-count/src/index.js`, line 152 in 3.14.0):

```js
const srUpdateStatus = debounce(updateSrStatus, SR_STATUS_DEBOUNCE_MS);   // 1200 ms, shared by every field
```

A debounce keeps only the latest call. So if field B changes before field A's 1.2 s is over, A's update is thrown away.

```mermaid
sequenceDiagram
    participant A as Field A
    participant T as Shared timer (1.2 s)
    participant B as Field B
    A->>T: update A's message
    Note over T: waiting…
    B->>T: update B's message
    Note over T: A's update is dropped
    T->>B: B's message updated ✅
    Note over A: A's message stays old ❌
```

## When it happens

- Any script that fills several fields at once (autofill, "copy from above", restoring a draft).
- A fast user who tabs from one counted field to the next and keeps typing.

## How we saw it

While testing [finding 2](02-character-count-prefilled.md) we sent an `input` event to both fields of the page at the same moment. The second field's hidden message became "24 characters left". The first field's stayed "25 characters allowed", although its visible text said "15 characters left".

This one is checked in the browser (the page's DOM), not by ear, because the stale text is only read when the user moves onto it.

## Candidate fix

One timer per field. For example, keep the debounced function in a `WeakMap` keyed by the input, the same way `validitySyncTimers` already works in that file.

## Already reported?

No. Nearby: [#6767](https://github.com/uswds/uswds/issues/6767) (over-limit announcements, closed) and [#6386](https://github.com/uswds/uswds/issues/6386)/#6387. See [already reported](already-reported.md).
