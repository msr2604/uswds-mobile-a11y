# 🧪 Test pages

Each page puts one **official USWDS example**, copied exactly, next to a plain HTML version with the same labels. Pages start with "Fixture start" and end with "Fixture end", so a walk knows where to stop. `index.html` links to all of them.

**Don't edit the pages by hand.** They are generated:

```bash
node scripts/fetch-official-examples.mjs   # download the examples from designsystem.digital.gov → fixtures/source/
node scripts/build-fixtures.mjs            # build the pages from them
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

Two more folders:

- `fixed/`: a page with one **candidate fix** applied, so before and after differ only by the fix. Also generated.
- `variants/`: small hand-made **control pages** that change one thing at a time, to find a bug's root cause.

Serve them, then open them from the emulator at `http://10.0.2.2:8771/` or from the simulator at `http://127.0.0.1:8771/`:

```bash
python3 -m http.server 8771 --directory fixtures
```

USWDS 3.14.0's CSS, JavaScript and the images and fonts the CSS uses are kept in `vendor/uswds-3.14.0/`, so runs need no network and always use the same files. The [U.S. Web Design System](https://github.com/uswds/uswds) is in the public domain in the U.S.; its fonts and some parts have their own open licenses (see `vendor/uswds-3.14.0/LICENSE.md`).
