# 🧪 Test pages

Small pages that put a USWDS 3.14.0 component next to its plain HTML version. Each page starts with a "Fixture start" line and ends with "Fixture end", so a walk knows where the component begins and stops. `index.html` links to all of them.

| Page | What's on it |
|---|---|
| `accordion.html` | Accordion (one open, one closed) vs `<details>` |
| `alert.html` | Info, error (`role="alert"`) and slim success alerts vs `role="status"` |
| `banner.html` | The ".gov" government banner |
| `button.html` | Default, secondary, `aria-disabled`, disabled, unstyled, link-as-button, icon-only |
| `character-count.html` | Character count vs plain `maxlength` |
| `checkbox.html` | Checkboxes vs native |
| `combo-box.html` | Combo box vs `<datalist>` |
| `date-picker.html` | Date picker vs `<input type="date">` |
| `file-input.html` | File input vs native |
| `modal.html` | Modal vs `<dialog>` |
| `navigation.html` | Basic header with the mobile menu |
| `radio-buttons.html` | Radios, including a tile with a description, vs native |
| `select.html` | Select vs native |
| `text-input.html` | Hint, required and error states vs native |
| `tooltip.html` | Tooltip vs `title` |

Serve them locally, then open them from the emulator at `http://10.0.2.2:8771/` or from the simulator at `http://127.0.0.1:8771/`:

```bash
python3 -m http.server 8771 --directory fixtures
```

USWDS styles and scripts are loaded from unpkg, not copied here. The [U.S. Web Design System](https://github.com/uswds/uswds) is in the public domain in the U.S., and its fonts and some parts use their own open licenses (see its LICENSE.md). The example text is our own.
