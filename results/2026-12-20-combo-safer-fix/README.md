# Combo box safer fix, walked with TalkBack (2026-12-20)

[Finding 5](../../findings/05-combo-box-silent-stops.md) found that removing `tabindex="-1"` from the combo box's two button wrappers removes TalkBack's silent stops, but breaks one desktop Safari case. The [desktop check](../../checks/2026-12-20-combo-box-desktop/README.md) found a safer version: wrappers not focusable, and pressing a button keeps focus in the text field (`mousedown` → `preventDefault()`). This run asks whether the safer version still removes the silent stops.

| | |
|---|---|
| Page | [`variants/combo-box-safer-fix`](../../fixtures/variants/combo-box-safer-fix.html): A as shipped, B safer fix |
| Reader and browser | TalkBack 17.0, Chromium 159.0.8154.0 (the stable Chrome 159 branch), Android 17 emulator |
| Walks | 3, all read to the end, all identical |

## Result

**The safer fix has no silent stop. The shipped combo box has one.**

| | Stops between the text field and "Toggle the dropdown list" |
|---|---|
| A. As shipped | 1, silent ("(nothing)") |
| B. Safer fix | 0 |

On B, TalkBack adds `Detected: Text, "<"` to the text field. That comes from TalkBack's on-screen text detection, not from the page; the same appeared on the wrappers-not-focusable variant in the [Chromium 159 rerun](../2026-12-20-chromium159/README.md). Full transcript: [`matrix.md`](matrix.md).

Only swiping was tested. The buttons were not activated with TalkBack, and VoiceOver was not walked.
