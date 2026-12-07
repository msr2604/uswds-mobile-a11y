# 📱🇺🇸 uswds-mobile-a11y

What do **TalkBack** and **VoiceOver** actually say on [USWDS](https://designsystem.digital.gov/) components on a phone? This repo has the test pages and the recorded results.

The recording is done with [mweb-talkover](https://github.com/msr2604/mweb-talkover), which drives the real screen readers in the Android emulator and the iOS Simulator.

## 📂 What's here

- 🧪 [`fixtures/`](fixtures/): one page per USWDS 3.14.0 component, each next to its plain HTML version
- 📊 [`results/`](results/): transcripts and findings, one file per run

## 🚀 Run it

```bash
npm install          # installs mweb-talkover
npm run serve        # serves fixtures/ on port 8771
npx talkover serve --platform android
npm run walk -- http://10.0.2.2:8771/accordion.html 15
```

See the [mweb-talkover setup guide](https://github.com/msr2604/mweb-talkover/blob/main/docs/setup.md) for the emulator and simulator.

## 📄 License

MIT for the pages and write-ups. USWDS is loaded from unpkg and keeps its own license.
