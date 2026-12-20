# What phone screen readers say on USWDS 3.14.0 components

Run of 2026-12-10. Raw walks: [`raw/`](raw/). Every walk goes from the top of the page to the "Fixture end" marker. Pages are named as in [`fixtures/`](../../fixtures/): `fixed/` pages have a candidate fix, `variants/` pages isolate a cause.

Each page was opened and walked with "next" (swipe right) from the top. A line ending in "…" was cut short by the screen reader's automation API.

## TalkBack 17.0.0.889642762 · Chrome 145.0.7632.218 · android 17

Read to the end, with all runs identical, on **2 of 2** pages.

| Page | Runs that agree | Steps | How the walk ended |
|---|---|---|---|
| tooltip | 3/3 | 10 | end-marker |
| variants/tooltip-causes | 3/3 | 13 | end-marker |

### tooltip

```
Fixture start: tooltip. heading 1
USWDS tooltip. heading 2
Standard tooltip. heading 3
Top. Show on top. Button | (hint) Double-tap to activate
Right. Show on right. Button | (hint) Double-tap to activate
Left. Show on left. Button | (hint) Double-tap to activate
Bottom. Show on bottom. Button | (hint) Double-tap to activate
Native HTML. heading 2
Show on top. Button. Top | (hint) Double-tap to activate
Fixture end
```

### variants/tooltip-causes

```
Fixture start: tooltip causes. heading 1
A. USWDS tooltip, as shipped. heading 2
Top. Show A. Button | (hint) Double-tap to activate
B. Plain button, aria-describedby to visible text. heading 2
Top. Show B. Button | (hint) Double-tap to activate
Top
C. Plain button, aria-describedby to a hidden role=tooltip. heading 2
Top. Show C. Button | (hint) Double-tap to activate
D. Plain button, aria-description. heading 2
Top. Show D. Button | (hint) Double-tap to activate
E. Plain button, title. heading 2
Show E. Button. Top | (hint) Double-tap to activate
Fixture end
```

## VoiceOver 27.2 · Safari · ios 27.2

Read to the end, with all runs identical, on **2 of 2** pages.

| Page | Runs that agree | Steps | How the walk ended |
|---|---|---|---|
| tooltip | 3/3 | 10 | end-marker |
| variants/tooltip-causes | 3/3 | 13 | end-marker |

### tooltip

```
Safari Fixture start: tooltip Heading level 1 main, Landmark
USWDS tooltip Heading level 2
Standard tooltip Heading level 3
Show on top description Top Button
Show on right description Right Button
Show on left description Left Button
Show on bottom description Bottom Button
Native HTML Heading level 2
Show on top Button Top
Fixture end end, main
```

### variants/tooltip-causes

```
Safari Fixture start: tooltip causes Heading level 1 main, Landm…
A. USWDS tooltip, as shipped Heading level 2
Show A description Top Button
B. Plain button, aria-describedby to visible text Heading level …
Show B description Top Button
Top
C. Plain button, aria-describedby to a hidden role=tooltip Headi…
Show C description Top Button
D. Plain button, aria-description Heading level 2
Show D description Top Button
E. Plain button, title Heading level 2
Show E Button Top
Fixture end end, main
```

