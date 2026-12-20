# Contributing

Corrections are the most useful contribution: a quote that does not match the data, a wrong source line, a finding that is already reported somewhere, or a result that differs on a real phone.

## Report something

Open an issue with:

- which finding or page, and what you expected
- your screen reader, its version, the browser and the device
- what was said, word for word if you can

## Change something

1. `npm ci`, then make the change. Pages come from `catalog/`; do not edit `fixtures/*.html` by hand ([add a page](docs/add-a-page.md)).
2. `npm run build && npm test`. Tests need no phone.
3. New walks go in a new run folder (`--date YYYY-MM-DD-label`). Saved walks are not edited (one documented exception: [data and terms](docs/data.md)); `npm test` checks that `matrix.md` and `compare-with-earlier.txt` match `raw/`.
4. In a finding, quote only what is in `results/`, link source lines at a tagged USWDS version, and state what was not tested.

Folder rules: `catalog/` imports nothing, `build/` only `catalog/`, `run/` only `catalog/` and mweb-talkover's `/client` and `/tools`. A test enforces them.

Never record a screen with personal data on it (an account, a notification). The emulator and simulator stay signed out.
