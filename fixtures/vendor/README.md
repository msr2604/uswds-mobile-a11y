# Vendored USWDS

`uswds-3.14.0/` holds the `dist/` files (CSS, JS, fonts, images) of the npm package [`@uswds/uswds@3.14.0`](https://www.npmjs.com/package/@uswds/uswds/v/3.14.0), unchanged. The fixture pages load them, so every walk uses exactly this release.

Their license terms are in [`uswds-3.14.0/LICENSE.md`](uswds-3.14.0/LICENSE.md): public domain in the U.S. for GSA work, with fonts under the SIL Open Font License 1.1 (Source Sans Pro, Merriweather) and the Apache License 2.0 (Roboto Mono), and icons under Apache 2.0.

`SHA256SUMS` lists a checksum for every file. `npm test` checks them, so a changed or missing file fails CI. After a deliberate upgrade, regenerate it from this folder:

```bash
find uswds-3.14.0 -type f ! -name LICENSE.md | sort | xargs shasum -a 256 > SHA256SUMS
```
