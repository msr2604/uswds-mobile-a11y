# Data and terms

What is in a saved walk, and what the words in the findings mean.

## Files of one run

```
results/<run>/                       run = YYYY-MM-DD, optionally -label (2026-12-19-chromium162)
├── run.json                         tools and versions that made the run (from 2026-12-20 on)
├── matrix.md                        every transcript, built from raw/ by npm run report
├── raw/<reader>/<page>.run<n>.json  one walk; reader = talkback | voiceover
└── clips/                           videos and GIFs (only some runs)
```

A `/` in a page name is `__` in a file name: `fixed__checkbox.run1.json` is the page `fixed/checkbox`. `npm test` checks that every file is named after the page and run inside it, that every walk reached the end marker, and that every `matrix.md` is exactly what `npm run report` builds from `raw/`.

## One walk: `raw/<reader>/<page>.run<n>.json`

| Field | Type | Meaning |
|---|---|---|
| `page` | string | Page name as in `fixtures/`, e.g. `fixed/checkbox` |
| `run` | 1, 2, 3 | Repeat number |
| `url` | string | What the phone opened. The host is `10.0.2.2` on Android (the computer, seen from the emulator) and `127.0.0.1` on the iOS Simulator; the real iPhone run has a private USB cable address. A unique query makes each walk a fresh, unvisited URL |
| `started` | ISO 8601, UTC | Start of the walk. UTC, so it can fall on the day after the folder's local date |
| `ended` | string | Why the walk stopped. `end-marker`: it reached "Fixture end" (every saved walk here). Others: `end-of-page`, `stuck`, `max-steps` |
| `caps.atName`, `caps.atVersion` | string | Screen reader and its version. TalkBack: its app version. VoiceOver: iOS has no separate VoiceOver version, so this is the iOS version |
| `caps.platformName`, `caps["talkover:platformVersion"]` | string | `android` or `ios`, and the OS version |
| `caps["talkover:browser"]` | string | e.g. `Chrome 145.0.7632.218`, `Chromium 162.0.8229.0`. Safari has no version of its own: it is part of iOS |
| `caps["talkover:device"]`, `caps["talkover:deviceId"]` | string | Emulator serial, simulator or phone; `deviceId` from 2026-12-10 on, not in the real iPhone run |
| `steps[]` | array | One entry per action, in order |
| `steps[].action` | `open` or `next` | `open`: the page was loaded; `next`: one swipe right |
| `steps[].ms` | number | Milliseconds since the walk started (from 2026-12-10 on) |
| `steps[].said[]` | array | Everything spoken after that action, in order. Empty = a silent stop |
| `steps[].said[].data` | string | One utterance |
| `steps[].said[].hint` | true | A TalkBack usage hint ("Double-tap to toggle"); shown as `(hint)` in `matrix.md` |
| `steps[].said[].truncated` | true | Cut short by the platform (VoiceOver: 64 characters); shown with "…" |
| `error` | string | Only on a failed walk (none are saved here) |

The 2026-12-06 VoiceOver walks were made before the tool flagged cut speech. `truncated` was added to them in commit bef03f2, by the rule the tool uses now: every phrase of 64 or more characters (162 of 891 phrases). Nothing else in those files changed. This is the only edit made to saved walks.

## `run.json`

Per reader: when the run finished, the mweb-talkover version and git commit, the USWDS version, the Node version, and the counts (pages, repeats, walks, failed, stopped early). Runs before 2026-12-20 have none; their versions are in [method](method.md#what-was-tested). `commit` is the one the lock file names, not a check of the code that ran: `2026-12-20-chromium159` says 0.3.0, but ran it with [one change added](../results/2026-12-20-chromium159/README.md#how-this-run-was-set-up).

## Terms

| Term | Meaning |
|---|---|
| **Walk** | Opening one page and swiping "next" from the top to the end marker |
| **Run** | A set of walks made together, saved in one `results/<run>/` folder |
| **Repeat** | One of the 3 walks of a page in a run |
| **Step** | One action: the page opening, or one swipe |
| **Stop** | Where the screen reader's focus lands after a swipe. An *extra stop* is one the plain HTML twin does not have |
| **Silent stop** | A stop where nothing is said |
| **Name** | What an element is called ("Sojourner Truth"). Comes from the `<label>`, the text, or `aria-label` |
| **Description** | Extra text attached with `aria-describedby` or `aria-description`, meant to come after the name |
| **Hint** | TalkBack's own usage text, "Double-tap to activate" |
| **Repeatable** | All 3 repeats of a page say the same, after the page opened |
| **Plain HTML twin** | The plain HTML control with the same labels, below the USWDS example. Its heading on the page says "Native HTML" |
| **Scenario page** | The official example with one change real sites make (a prefilled value) |
| **Fixed page** | `fixed/<name>`: the same page with one candidate fix added |
| **Cause page** | `variants/<name>`: hand-written sections that each change one thing |
