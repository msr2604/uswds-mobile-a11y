# Add a page

There are four kinds of pages. Three are generated from the `catalog/`; cause pages are written by hand.

| Kind | Where you add it | What it is |
|---|---|---|
| Component | `catalog/pages.mjs` | An official example next to plain HTML |
| Scenario | `catalog/scenarios.mjs` | An official example with one real-world change |
| Fix | `catalog/fixes.mjs` | A page plus one candidate fix |
| Cause page | `fixtures/variants/` + `catalog/variants.mjs` | Hand-made: one change per section |

After any change:

```bash
npm run build    # writes fixtures/
npm test         # checks everything still fits together
```

## A new component

Add one entry to `catalog/pages.mjs`:

```js
'range-slider': {
  slug: 'range-slider',                  // designsystem.digital.gov/components/range-slider/
  variants: ['Default'],                 // which examples on that page (leave out for all)
  native: `<label for="n-r">Range</label> <input id="n-r" type="range">`,   // same label, plain HTML
},
```

Then `npm run fetch` (downloads the official HTML) and `npm run build`.

## A scenario

A scenario is the official example plus **one** change that real sites make. Say what the change is, in words:

```js
'character-count-prefilled': {
  from: 'character-count',
  what: 'The fields already have values, as when a saved form is reopened.',
  change: (html) => html.replace('name="with-hint-input"', 'name="with-hint-input" value="Washington"'),
},
```

The build fails if the change did not apply, so a scenario can never silently equal the original.

## A fix

A fix is a `style` or a `script` added to the page. It stands in for a change in USWDS itself:

```js
'combo-box': {
  what: 'Make the button wrappers non-focusable (remove tabindex="-1").',
  script: `window.addEventListener('load', () => { /* … */ });`,
},
```

It is written to `fixtures/fixed/combo-box.html`. Before and after differ only by the fix.

## A cause page

When you don't know *why* something happens, write a small page by hand in `fixtures/variants/`. Each section changes **one thing**:

```html
<h2>A. As shipped</h2>      …
<h2>B. Label display block</h2>   …
<h2>C. No drawn box</h2>    …
```

Start it with `Fixture start: …`, end it with `Fixture end`, and list it in `catalog/variants.mjs` with one line about what it tests. Then:

```bash
npm run walk -- android variants/my-causes
```

The section where the problem disappears names the cause.

## Writing it up

A finding needs, in this order: the same result in all 3 repeats → a cause (a source line, or a cause page) → a candidate fix walked the same way → before and after clips → a check of [what is already reported](../findings/already-reported.md). Then copy the shape of an existing page in [`findings/`](../findings/): the summary table first, limits stated plainly.
