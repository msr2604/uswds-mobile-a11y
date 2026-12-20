# Test pages

Each page puts one **official USWDS example**, copied exactly, next to a plain HTML version with the same labels. Pages start with "Fixture start" and end with "Fixture end", so a walk knows where to stop. `index.html` links to all of them.

**Don't edit the pages by hand.** They are generated from [`catalog/`](../catalog/):

```bash
npm run fetch    # download the examples from designsystem.digital.gov → catalog/official-examples.json
npm run build    # build the pages from them
```

Every page says at the top which example and variants it uses, from which URL, and on which date.

| Page | What's on it |
|---|---|
| `accordion.html` | Borderless accordion vs `<details>` |
| `alert.html` | Standard alerts vs `role="status"` |
| `banner.html` | The .gov banner |
| `button.html` | Default buttons (default, hover, active, focus, disabled, `aria-disabled`, unstyled) vs native |
| `character-count.html` | Character count (input and textarea) vs plain input |
| `character-count-prefilled.html` | **Scenario:** the same, with the fields already filled in, as when a saved form is reopened |
| `checkbox.html` | Default and tile checkboxes vs native |
| `combo-box.html` | Combo box vs `<datalist>` |
| `date-picker.html` | Date picker vs `<input type="date">` |
| `file-input.html` | Single file, and specific file types with a hint, vs native |
| `modal.html` | Default modal vs `<dialog>` |
| `navigation.html` | Basic header |
| `radio-buttons.html` | Default and tile radios vs native |
| `select.html` | Select vs native |
| `text-input.html` | Text input and textarea vs native |
| `tooltip.html` | Standard tooltips vs `title` |

Three more folders:

- `fixed/`: a page with one **candidate fix** applied, so before and after differ only by the fix. Also generated.
- `variants/`: small hand-made **cause pages** that change one thing at a time, to find out why something happens.
- `vendor/`: USWDS 3.14.0's files, unchanged, with checksums ([details](vendor/README.md)).

| Cause page | What it tests |
|---|---|
| `variants/checkbox-causes.html` | One CSS property of the checkbox label changed per section, plus candidate fixes |
| `variants/checkbox-controls.html` | An earlier test: is the off-screen input the cause of the double stop? (It is not.) |
| `variants/combo-box-controls.html` | The combo box with the separator hidden, the wrappers not focusable, and both |
| `variants/combo-box-safer-fix.html` | The combo box as shipped next to the safer fix: wrappers not focusable, and pressing a button keeps focus in the text field |
| `variants/tooltip-causes.html` | A USWDS tooltip next to plain buttons that get the same text in other ways |

To hear a page, see [run it yourself](../docs/run-it-yourself.md). To add one, see [add a page](../docs/add-a-page.md).

USWDS 3.14.0's CSS, JavaScript and the images and fonts the CSS uses are kept in `vendor/uswds-3.14.0/`, so runs need no network and always use the same files. `npm test` checks them against `vendor/SHA256SUMS`. The [U.S. Web Design System](https://github.com/uswds/uswds) is in the public domain in the U.S.; its fonts and some parts have their own open licenses (see `vendor/uswds-3.14.0/LICENSE.md`).
