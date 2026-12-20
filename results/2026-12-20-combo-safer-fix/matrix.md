# What phone screen readers say on USWDS 3.14.0 components

Run of 2026-12-20-combo-safer-fix. Raw walks: [`raw/`](raw/). Every walk goes from the top of the page to the "Fixture end" marker. Pages are named as in [`fixtures/`](../../fixtures/): `fixed/` pages have a candidate fix, `variants/` pages isolate a cause.

Each page was opened and walked with "next" (swipe right) from the top. A line ending in "…" was cut short by the screen reader's automation API.

## TalkBack 17.0.0.889642762 · Chromium 159.0.8154.0 · android 17

Read to the end, with all runs identical, on **1 of 1** pages.

| Page | Runs that agree | Steps | How the walk ended |
|---|---|---|---|
| variants/combo-box-safer-fix | 3/3 | 11 | end-marker |

### variants/combo-box-safer-fix

```
Fixture start: combo box safer fix. heading 1
A. As shipped. heading 2
Fruit A
collapsed. Fruit A. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
(nothing)
Toggle the dropdown list. Button | (hint) Double-tap to activate
B. Safer fix. heading 2
Fruit B
collapsed. Fruit B. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view | Detected: Text, "<".
Toggle the dropdown list. Button | (hint) Double-tap to activate
Fixture end
```

