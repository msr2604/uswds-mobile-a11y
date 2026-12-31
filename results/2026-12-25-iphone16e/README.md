# Three pages on a real iPhone (2026-12-25)

Every earlier VoiceOver walk here was made on the iOS Simulator. This run asks whether a real iPhone says the same.

| | |
|---|---|
| Pages | File input ([finding 1](../../findings/01-file-input-name.md)), prefilled character count ([finding 2](../../findings/02-character-count-prefilled.md)), combo box ([finding 5](../../findings/05-combo-box-silent-stops.md)) |
| Phone | iPhone 16e, iOS 27.2.1, Safari, VoiceOver |
| Compared with | iOS 27.2 Simulator, [2026-12-06](../2026-12-06/matrix.md) |
| Walks | 9 (3 per page), all read to the end |

## Result

**The iPhone said the same words as the simulator at every step, in all 9 walks.** The speech while each page opened matched too.

| Page | What VoiceOver said on the iPhone |
|---|---|
| File input | "Choose from folder no file selected Button" (the label is not the name) |
| Prefilled character count | "25 characters allowed" (it should be 15 left) |
| Combo box | "Toggle the dropdown list Button", with no silent stop before it |

Transcripts: [`matrix.md`](matrix.md). Step-by-step comparison: [`compare-with-earlier.txt`](compare-with-earlier.txt).

## How it was run

The same mweb-talkover server, walk and iOS helper app as on the simulator. The helper app was signed for the phone, and the pages were served over the USB cable, so the `url` in the raw files has a private cable address. mweb-talkover has no option for real phones yet, so `npm run matrix` cannot repeat this run. A short script pointed it at the phone: [`phone-walk.mjs`](phone-walk.mjs), kept as used and not supported (the private values are taken out). The script filled in the device name and iOS version; Xcode's test report shows the same.

## Limits

- One iPhone, three pages, swipe only. The other pages and the fixed pages were not walked on it.
- The phone ran iOS 27.2.1, the simulator 27.2.
- VoiceOver phrases are still cut at 64 characters, so a difference after that point would not show.
- No real Android phone was tested.
