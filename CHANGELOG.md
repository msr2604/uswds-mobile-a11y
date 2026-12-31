# Changelog

Changes to the results and findings, newest first. Code-only changes are in the git history.

## Unreleased

- mweb-talkover is now 0.3.1, so the [Chromium rerun](docs/run-it-yourself.md#3-rerun-on-a-chromium-build) works after `npm ci`. With 0.3.0 the browser setting was ignored and Chrome was walked.
- The script behind the real iPhone run is published as used: [`phone-walk.mjs`](results/2026-12-25-iphone16e/phone-walk.mjs).
- 5: A fix is open in USWDS as [#7116](https://github.com/uswds/uswds/pull/7116).
- 1 to 5: the WCAG row is now called "Related WCAG criteria", since nothing here is a conformance claim.
- 1, 2, 5: Checked on a real iPhone 16e with VoiceOver: same words as the simulator on all three pages ([run](results/2026-12-25-iphone16e/README.md)).
- 6: Corrected. The order comes from Chrome and TalkBack together: Chrome sends the description as a hint, and TalkBack says the hint before the name. It was described as the browser's order alone.
- 5: Reported to USWDS as [#7113](https://github.com/uswds/uswds/issues/7113). 6: already reported to Chromium as [562276483](https://issues.chromium.org/issues/562276483).
- [Related work](docs/related-work.md): added TalkOver (npm `talkover`), a VoiceOver tool for iOS apps.
- 5: The safer combo box fix walked with TalkBack on Chromium 159: no silent stop ([run](results/2026-12-20-combo-safer-fix/README.md), new cause page `variants/combo-box-safer-fix`).

## 1.1.0 (2026-12-20)

[10.5281/zenodo.25458732](https://doi.org/10.5281/zenodo.25458732)

- New [related work](docs/related-work.md) page: six checked papers and four tools, and what is new here.
- TalkBack rerun on Chromium 159.0.8154.0, a build from the stable Chrome 159 branch: [results](results/2026-12-20-chromium159/README.md). Same words as Chromium 162 on 24 of 25 pages, so the browser changes in findings 4, 5 and 6 reached stable Chrome.
- 5: Desktop check of the combo box fix ([check](checks/2026-12-20-combo-box-desktop/README.md)). Removing the wrapper `tabindex` alone erases typed text in one Safari case; also keeping focus in the input when the buttons are pressed works.

## 1.0.0 (2026-12-20)

First citable release: [10.5281/zenodo.25444709](https://doi.org/10.5281/zenodo.25444709). Everything below, from the 2026-12-06 run on, is in it.

**License:** results, findings and docs are now under CC BY 4.0 ([LICENSE-DATA](LICENSE-DATA)); code stays MIT.

**Findings**

- 1: The fix now adds the hint to the description instead of replacing it; Chromium 162 quotes added. Marked as a known harness issue (`FI-LABEL-RELATION-MISSING`).
- 2: The proposed source fix counts the value before the live region is turned on, so nothing is announced on page load. Marked as known in the harness notes.
- 3: Marked "not walked" (found from the source) and already known in the harness notes; severity low.
- 4: Narrowed to checkboxes. The radio double stop was gone on Chromium 162. The CSS change is now a candidate direction, not a fix, because it hides TalkBack's focus outline.
- 5: Two silent stops on Chrome 145, one on Chromium 162. The fix needs a desktop Safari check.
- 6: Now an observation about the browser's order, not a USWDS problem.
- Already reported: re-checked on 2026-12-20 against uswds/uswds and uswds/accessibility-harness.

**Data and tools**

- `npm run compare` makes `compare-with-earlier.txt` (was hand-run, now checked by a test). Docs links to headings are checked too.
- `run.json` records the tool versions of each new run. Run folders can carry a label (`2026-12-19-chromium162`).
- Tests check every saved walk, every `matrix.md`, the vendored USWDS checksums, and that `npm run build` reproduces `fixtures/`.
- New docs: [method and limits](docs/method.md) (rewritten), [data and terms](docs/data.md), Chromium rerun steps.

## 2026-12-19

- TalkBack rerun on Chromium 162.0.8229.0: [results](results/2026-12-19-chromium162/README.md). Radio double stop fixed by the browser; combo box 2 silent stops → 1.
- mweb-talkover 0.3.0: VoiceOver tables include the first item.

## 2026-12-10

- Tooltip and its cause page walked on both readers. Repository split into `catalog/`, `build/`, `run/`; six findings written up.

## 2026-12-06

- First full run: 24 pages on TalkBack + Chrome 145, 23 on VoiceOver + Safari, 3 repeats each. Clips recorded.
