# Existing USWDS reports for our candidate findings (checked 2026-12-06)

Searched uswds/uswds issues and pull requests (open and closed), including the open accessibility-harness stack (#7091, PRs #7039–#7089). That harness covers desktop browsers, macOS VoiceOver and NVDA. It has no TalkBack or iOS VoiceOver lane.

| Finding (USWDS 3.14.0) | Already reported? | Where | What we add |
|---|---|---|---|
| File input: USWDS JS sets `aria-label` ("Choose from folder" on touch), which replaces the `<label>`; "Upload a document" is never read | **Yes, as a known defect in an open test PR** | #7059 lists `FI-LABEL-RELATION-MISSING` (WCAG 2.5.3 Label in Name). No issue or fix PR. The touch `aria-label` came from #6660 (merged 2026-07-09, closes #3567) | TalkBack and iOS VoiceOver transcripts; a fix |
| Character count: a prefilled value shows and announces "25 characters allowed" until the user types (should be "15 characters left") | **Partly.** #5963 (React framing) closed *not planned* 2026-05-02, "USWDS is currently understaffed". #4399 (dynamic insert) closed *not planned*. #7053 notes it in docs: "no test covers this" | — | Plain-HTML repro (a `value` attribute, no framework); affects every user, not only screen readers; a small fix |
| Checkbox / radio: TalkBack swipe stops twice per option (input, then label alone); native stops once. A regression from 3.12.0: PR #6192 (fix for #6111) changed the label from `block` to `inline-block` | **No** | Related but different cause (`left: -999em`): #6068 (open, macOS Voice Control), #4082 (closed 2022, "could not reproduce", TalkBack explore-by-touch), #7054 `CB-RTL-OFFSCREEN-INPUT`. Our cause page shows the off-screen input is *not* the cause of the extra swipe stop; the label's `display: inline-block` is | First repeatable TalkBack swipe evidence (3/3 runs); cause page that isolates `display: inline-block`; one-line fix |
| Combo box: TalkBack makes 2 silent stops between the input and the toggle button | **No** | Nearby only: #5905 (verbose announcements, desktop), #7056 lists other combo-box defects but not this | New finding; control page shows the `tabindex="-1"` wrappers alone cause it |
| Tooltip: TalkBack reads the tooltip text before the button name ("Saves your progress. Save. Button") | **No** (different ask exists) | #6220 / #5891 (open) ask to announce the word "tooltip" | Lower priority |
| Character count: one debounced screen-reader update (1200 ms) is shared by every character count on the page, so when two fields update within 1.2 s the first field's status is never updated | **No** | Nearby: #6767 (over-limit announcements, closed), #6386/#6387 (`.off()` cleanup) | New finding, from the source (`srUpdateStatus` in `usa-character-count/src/index.js`) and seen on the page |
| Tile checkbox/radio with a description: TalkBack stops twice, VoiceOver three times | **Partly** | #6525 (open): hint text inside the label, reported for JAWS/NVDA | Phone screen reader evidence for #6525 |

## Context worth knowing

- Many outside fix PRs are open and unmerged (for example #7028, #7030, #6976, #7026, #6796, #6758). The team has said it is understaffed.
- Best fit for our work: mobile screen reader evidence that the harness in #7091 does not cover, attached to small, well-tested fixes.
