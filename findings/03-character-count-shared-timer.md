# 3 · Two character counts share one screen-reader timer

**When two counted fields change within 1.2 seconds, the first field's screen-reader message is never updated.**

| | |
|---|---|
| Component | Character count, USWDS 3.14.0 |
| Readers | Not walked. Found in the source and seen in the page's DOM in the browser |
| Evidence | Source line below. No recording: the stale text is only heard if the user moves onto it |
| Related WCAG criteria | 4.1.3 Status Messages |
| Severity | Low: the visible text is right; only the hidden status goes stale |
| Upstream | Already known to USWDS ([harness README line 77](https://github.com/uswds/accessibility-harness/blob/main/testing/components/usa-character-count/README.md)). No issue or fix yet |

## Why

USWDS waits 1.2 s after typing before it updates the hidden screen-reader message. That wait is one debounced function for the **whole page**, not one per field ([`index.js#L152`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-character-count/src/index.js#L152)):

```js
const srUpdateStatus = debounce(updateSrStatus, SR_STATUS_DEBOUNCE_MS);   // 1200 ms, shared by every field
```

A debounce keeps only its latest call. If field B changes before field A's 1.2 s is over, A's update is dropped. The 100 ms recovery debounce on the next line ([`#L154`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-character-count/src/index.js#L154)) is shared the same way.

```mermaid
sequenceDiagram
    participant A as Field A
    participant T as One shared debounce (1.2 s)
    participant B as Field B
    A->>T: update A's message
    Note over T: waiting
    B->>T: update B's message
    Note over T: A's call is replaced
    T->>B: B's message updated
    Note over A: A's message stays old
```

## When it happens

- A script that fills several fields at once: autofill, "same as above", restoring a draft.
- A fast user who moves from one counted field to the next and keeps typing.

## How it was seen

While building the stand-in for [finding 2](02-character-count-prefilled.md), one `input` event was sent to both fields of the page at the same moment. In the DOM, the second field's hidden message became "24 characters left". The first field's stayed "25 characters allowed", while its visible text said "15 characters left". That is why the finding 2 stand-in writes the hidden status directly.

## Candidate fix

One pair of debounced functions per field, kept in a `WeakMap` keyed by the input, the same way `validitySyncTimers` already works in that file ([`#L156`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-character-count/src/index.js#L156)). The `.cancel()` calls would then be per field too. Not built or tested.

## Already reported?

Yes: USWDS's harness README says "One screen reader debounce serves every field on the page". New here: a page that shows it, and a per-field fix. Nearby: [#6767](https://github.com/uswds/uswds/pull/6767) (over-limit announcements, merged in 3.14.0). See [already reported](already-reported.md).
