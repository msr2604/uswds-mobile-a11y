# 🚀 Run it yourself

## 1. One-time setup

You need:

- a Mac with **Node 22+**
- for TalkBack: the **Android emulator** with a Google Play image
- for VoiceOver: **Xcode 27+** with an iOS 27+ simulator

Then follow mweb-talkover's short [setup guide](https://github.com/msr2604/mweb-talkover/blob/main/docs/setup.md) (a few settings in the emulator, one build command for iOS).

```bash
git clone https://github.com/msr2604/uswds-mobile-a11y.git
cd uswds-mobile-a11y
npm install
npx talkover build-ios --udid <udid>   # only for VoiceOver, once
```

Start your emulator, or boot your simulator. Use one phone at a time. With several of either running, pick one with `--serial emulator-5584` or `--udid <udid>`.

## 2. The commands

Every command takes the phone first: `android` or `ios`. Each one starts the screen reader, does its job and turns the screen reader off again.

| Command | What it does | Time |
|---|---|---|
| `npm run walk -- android checkbox` | Walks one page and prints the transcript | about 1 min |
| `npm run matrix -- android` | Walks **every** page 3 times and saves each walk | about 45 min |
| `npm run matrix -- android checkbox tooltip` | The same for just these pages | a few min |
| `npm run report` | Writes `results/<date>/matrix.md` from the saved walks | instant |
| `npm run clip -- android checkbox` | Records before/after videos and GIFs of a page | about 2 min |
| `npm run focus` | Cuts the short GIFs listed in `clips/focus.json` | instant |

Page names are the file names in [`fixtures/`](../fixtures/) without `.html`, for example `checkbox`, `fixed/checkbox` or `variants/checkbox-causes`.

No phone needed for these:

| Command | What it does |
|---|---|
| `npm test` | Checks that pages match the catalog, links work and folder borders hold |
| `npm run build` | Rebuilds the pages from the catalog |
| `npm run fetch` | Downloads the official examples again (only when USWDS changes) |

## 3. Where results go

```
results/2026-12-06/
├── raw/talkback/checkbox.run1.json     ← one file per walk
├── raw/voiceover/…
├── matrix.md                           ← all transcripts + do the runs agree?
└── clips/talkback-checkbox-before.mp4  ← videos, GIFs, caption timings
```

A new day gets a new folder, so old results are never overwritten. Use `--date 2026-12-06` to add to an existing run.

## 🩺 If something goes wrong

| What you see | What to do |
|---|---|
| Every step says `(nothing)` on Android | TalkBack's speech log is off. See the setup guide. |
| `no simulator is booted` | Boot one, or pass `--udid <udid>`. |
| iOS stops with `exit 65` | Restart the simulator and run again. |
| `unknown page(s)` | Check the name against the list the command prints. |
| A walk differs between runs | Look at the "Differs in" line in `matrix.md`. One odd run out of 3 is usually the screen reader starting on the browser toolbar. |

More fixes are in mweb-talkover's [common problems](https://github.com/msr2604/mweb-talkover/blob/main/docs/setup.md#-common-problems).
