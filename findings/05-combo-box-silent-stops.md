# 5 · Combo box: a silent TalkBack stop before the toggle button

**Between the text field and its "Toggle the dropdown list" button, TalkBack stops and says nothing.**

| | |
|---|---|
| Component | Combo box, USWDS 3.14.0 |
| Readers | TalkBack 17.0: affected. VoiceOver (iOS 27.2): not affected |
| Evidence | 3 repeats each on Chrome 145 (2026-12-06), Chromium 162 (2026-12-19) and Chromium 159 (2026-12-20). [Cause page](../fixtures/variants/combo-box-controls.html): TalkBack, both browsers |
| Related WCAG criteria | None failed directly. An empty stop has no name or role |
| Severity | Low: nothing is lost, but an empty stop may sound like a broken page |
| Upstream | Reported 2026-12-22: [#7113](https://github.com/uswds/uswds/issues/7113), fix open [#7116](https://github.com/uswds/uswds/pull/7116). Not retested on USWDS `develop`, where [#6842](https://github.com/uswds/uswds/pull/6842) changed the combo box for iOS VoiceOver |

> [!NOTE]
> **Rerun on Chromium 162 (2026-12-19):** Chrome 145 had **two** silent stops; Chromium 162 has **one**. Removing the wrappers' `tabindex` still removes the last one. Chromium 159, the stable Chrome branch, also has one ([run](../results/2026-12-20-chromium159/README.md)). See the [rerun](../results/2026-12-19-chromium162/README.md).

| TalkBack, official page | TalkBack, without the wrapper `tabindex` |
|:---:|:---:|
| <img src="../results/2026-12-06/clips/talkback-combo-box-before.focus.gif" alt="TalkBack stops twice with no speech between Select a fruit and Toggle the dropdown list" width="280"> | <img src="../results/2026-12-06/clips/talkback-combo-box-after.focus.gif" alt="TalkBack goes from Select a fruit straight to Toggle the dropdown list" width="280"> |
| [video](../results/2026-12-06/clips/talkback-combo-box-before.mp4) · [whole walk](../results/2026-12-06/clips/talkback-combo-box-before.gif) | [video](../results/2026-12-06/clips/talkback-combo-box-after.mp4) · [whole walk](../results/2026-12-06/clips/talkback-combo-box-after.gif) |

*Recorded on Chrome 145, 2026-12-06, so the clip shows two silent stops.*

## What is said (TalkBack)

| Official, Chrome 145 | Official, Chromium 162 | Change, Chrome 145 | Change, Chromium 162 |
|---|---|---|---|
| "Select a fruit. collapsed. Edit box" | "collapsed. Select a fruit. Edit box" | "Select a fruit. collapsed. Edit box" | "collapsed. Select a fruit. Edit box" |
| *(silent)* | *(silent)* | "Toggle the dropdown list. Button" | "Toggle the dropdown list. Button" |
| *(silent)* | "Toggle the dropdown list. Button" | | |
| "Toggle the dropdown list. Button" | | | |

## Why

USWDS wraps the clear and toggle buttons in `<span>`s with `tabindex="-1"` ([`index.js#L246-L251`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-combo-box/src/index.js#L246-L251)):

```html
<span class="usa-combo-box__clear-input__wrapper" tabindex="-1">…</span>
<span class="usa-combo-box__toggle-list__wrapper" tabindex="-1">…</span>
```

On Chrome 145 both focusable, empty wrappers become TalkBack stops. Chromium 162 skips one of them, probably because of its change to skip focusable nodes with no name ([3c649af3ff](https://github.com/chromium/chromium/commit/3c649af3ff), September 2026). The [cause page](../fixtures/variants/combo-box-controls.html) tested the two suspects:

| Change | Silent stops, Chrome 145 | Silent stops, Chromium 162 |
|---|:---:|:---:|
| None (as shipped) | 2 | 1 |
| Hide the separator between the buttons | 2 | 1 |
| **Remove `tabindex` from the wrappers** | **0** | **0** |

## Candidate direction

Removing `tabindex="-1"` from the two wrappers removes the silent stops. But the `tabindex` may be there on purpose:

- The component closes and resets on `focusout` unless focus stays inside it ([`#L845-L851`](https://github.com/uswds/uswds/blob/v3.14.0/packages/usa-combo-box/src/index.js#L845-L851)).
- Desktop Safari and Firefox on macOS do not focus a `<button>` when it is clicked. A focusable wrapper likely keeps focus inside the component then.

**Desktop check (2026-12-20):** with the wrappers not focusable, the buttons still work with mouse and keyboard, but with Safari's click rule, typing "Ap" and then clicking the toggle button erases the text. So removing the `tabindex` alone is not safe. Keeping focus in the input when the buttons are pressed (`mousedown` → `preventDefault()`) and then dropping the wrapper `tabindex` behaved as shipped in every step. With TalkBack on Chromium 159 this safer version has no silent stop, in 3 of 3 walks ([run](../results/2026-12-20-combo-safer-fix/README.md)). Real Safari and Firefox were not available, and Safari's click rule was added to the page by hand; see the [check](../checks/2026-12-20-combo-box-desktop/README.md).

## Try it

```bash
npm run walk -- android combo-box                      # official
npm run walk -- android fixed/combo-box                # without the wrapper tabindex
npm run walk -- android variants/combo-box-controls    # the suspects, one by one
npm run walk -- android variants/combo-box-safer-fix   # as shipped next to the safer fix
```

## Already reported?

Not before this study. Reported as [#7113](https://github.com/uswds/uswds/issues/7113), fix open [#7116](https://github.com/uswds/uswds/pull/7116). See [already reported](already-reported.md).
