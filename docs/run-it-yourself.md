# Run it yourself

## 1. One-time setup

You need a Mac with **Node 22+** ([`.nvmrc`](../.nvmrc)), and:

- for TalkBack: the **Android emulator** with a Google Play image (about 8 GB of disk)
- for VoiceOver: **Xcode 27+** with an iOS 27+ simulator

Then follow mweb-talkover's short [setup guide](https://github.com/msr2604/mweb-talkover/blob/main/docs/setup.md): a few settings in the emulator, one build for iOS.

```bash
git clone https://github.com/msr2604/uswds-mobile-a11y.git
cd uswds-mobile-a11y
npm ci
npx talkover build-ios --udid <udid>   # VoiceOver only, once
```

Start your emulator or boot your simulator. With several running, pick one with `--serial emulator-5584` or `--udid <udid>`.

## 2. The commands

Phone commands take the platform first, `android` or `ios`. Each starts the screen reader, does its job and turns it off again, also when stopped with Ctrl-C.

| Command | What it does | Time |
|---|---|---|
| `npm run walk -- android checkbox` | Walks one page and prints the transcript | about 1 min |
| `npm run matrix -- android` | Walks **every** page 3 times and saves each walk | about 45 min |
| `npm run matrix -- android checkbox tooltip` | The same for just these pages | a few min |
| `npm run matrix -- android --date 2026-12-21-mylabel` | Saves into a run folder with your own label | |
| `npm run report -- --date 2026-12-21` | Writes `matrix.md` for a run (default: the newest) | instant |
| `npm run clip -- android checkbox` | Records before and after videos and GIFs | about 2 min |
| `npm run focus -- --date 2026-12-06` | Cuts the short GIFs listed in `clips/focus.json` | instant |
| `npm run compare -- 2026-12-19-chromium162` | Shows every step that changed since the earlier run of each page (`--write` saves it) | instant |

Page names are the file names in [`fixtures/`](../fixtures/) without `.html`: `checkbox`, `fixed/checkbox`, `variants/checkbox-causes`. A run name is a date with an optional label: `YYYY-MM-DD` or `YYYY-MM-DD-label`.

`matrix` will not write into a reader folder that already has walks, so earlier results are never mixed or overwritten. Exit codes: **0** done, **1** a walk failed or stopped before the end, **2** bad command line. Add `DEBUG=1` for stack traces.

No phone needed:

| Command | What it does |
|---|---|
| `npm test` | Pages match the catalog, results are complete and consistent, links work, folder borders hold |
| `npm run build` | Rebuilds the pages from the catalog (CI checks the output matches `fixtures/`) |
| `npm run fetch` | Downloads the official examples again (only when USWDS changes) |

## 3. Rerun on a Chromium build

How [2026-12-19-chromium162](../results/2026-12-19-chromium162/README.md) was made. Use a fresh emulator so your main one keeps its Chrome. Download a build from Google's [Chromium snapshots](https://commondatastorage.googleapis.com/chromium-browser-snapshots/index.html?prefix=Android_Arm64/) (this run: `Android_Arm64/1778593/chrome-android.zip`), unzip it in its own folder, then:

```bash
adb install -r <the .apk from the zip>
adb shell pm grant org.chromium.chrome android.permission.ACCESS_LOCAL_NETWORK
adb shell am set-debug-app --persistent org.chromium.chrome
adb shell "echo '_ --disable-fre' > /data/local/tmp/chrome-command-line"
TALKOVER_BROWSER_PACKAGE=org.chromium.chrome npm run matrix -- android --date 2026-12-21-chromium
```

- Without the local network permission every page fails with `ERR_LOCAL_NETWORK_PERMISSION_MISSING`.
- `--disable-fre` skips the welcome screens; Chromium reads that file only when it is the debug app. No terms are accepted and nothing is signed in.
- `TALKOVER_BROWSER_PACKAGE` needs mweb-talkover 0.3.1, which `npm ci` installs. Check the first line of `npm run walk`: it names the browser. An older version ignores the setting and walks Chrome.
- Chromium 159 ([2026-12-20-chromium159](../results/2026-12-20-chromium159/README.md), build `1739815`) also shows a notifications prompt on first use. Answer "No thanks" once, with TalkBack off, before the run.

## 4. If something goes wrong

| What you see | What to do |
|---|---|
| Every step says `(nothing)` on Android | TalkBack's speech log is off. See the setup guide. |
| `no simulator is booted` | Boot one, or pass `--udid <udid>`. |
| iOS stops with `exit 65` | Restart the simulator and run again. |
| `unknown page(s)` | Check the name against the list the command prints. |
| `already has walks` | Pick a new `--date` label, or move the old folder away. |
| A page differs between repeats | See "Differs in" in `matrix.md`. One odd repeat in 3 is usually focus starting on the browser toolbar. |

More fixes: mweb-talkover's [common problems](https://github.com/msr2604/mweb-talkover/blob/main/docs/setup.md#-common-problems).
