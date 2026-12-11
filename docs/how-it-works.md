# 🧩 How it works

The study is a small pipeline. Each folder does one job and hands its output to the next.

```mermaid
flowchart TB
    site["🌐 designsystem.digital.gov<br/>official examples"]
    subgraph repo ["this repo"]
      catalog["📋 catalog/<br/>pages, scenarios, fixes, cause pages"]
      build["🏗️ build/<br/>fetch + render"]
      fixtures["🧪 fixtures/<br/>HTML pages + USWDS 3.14.0"]
      run["📱 run/<br/>walk · matrix · report · clip"]
      results["📊 results/&lt;date&gt;/<br/>raw walks, matrix, videos"]
      findings["🔍 findings/<br/>one page per finding"]
    end
    talkover["🔊 mweb-talkover<br/>TalkBack + VoiceOver"]

    site -- "npm run fetch" --> catalog
    catalog -- "npm run build" --> build --> fixtures
    fixtures --> run
    run <--> talkover
    run --> results
    results -. "read by a person" .-> findings
```

## The four parts

| Folder | Its one job | Never does |
|---|---|---|
| 📋 `catalog/` | Says **what** is tested: which official examples, which scenarios, which fixes | Touch a phone or write files |
| 🏗️ `build/` | Turns the catalog into HTML pages | Talk to a phone |
| 📱 `run/` | Opens pages on a phone with a screen reader and saves what was said | Change pages |
| 🔍 `findings/` | Explains what the results mean | Hold data that isn't in `results/` |

These borders are checked by a test (`test/boundaries.test.mjs`). For example, `catalog/` may not import anything from `build/` or `run/`.

## What a page looks like

Every page has the same four parts, so every walk is comparable:

```
Fixture start: checkbox        ← where the walk begins
USWDS checkbox                 ← the official example, copied unchanged
Native HTML                    ← a plain HTML version with the same labels
Fixture end                    ← where the walk stops
```

The plain HTML version is the yardstick. If USWDS and plain HTML sound the same, fine. If not, that is worth a look.

## What happens in one walk

```mermaid
sequenceDiagram
    participant R as 📱 run/walk.mjs
    participant T as 🔊 mweb-talkover
    participant P as Phone (emulator or simulator)
    R->>T: start the screen reader
    R->>T: open fixtures/checkbox.html
    T->>P: open in Chrome or Safari
    loop until "Fixture end"
        R->>T: next
        T->>P: 👉 swipe right
        P-->>T: 🔊 "Sojourner Truth. Check box"
        T-->>R: what was said
    end
    R->>T: stop (screen reader off)
```

`npm run matrix` does this for every page, 3 times, and saves each walk. `npm run report` then checks that the 3 walks said the same thing.

## From "that sounds odd" to a finding

```mermaid
flowchart LR
    odd["👂 USWDS sounds different<br/>from plain HTML"] --> repeat["🔁 Same in all 3 runs?"]
    repeat --> cause["🔬 Cause page:<br/>change one thing at a time"]
    cause --> fix["🩹 Fixed page:<br/>same page + one fix"]
    fix --> clip["🎬 Before/after video"]
    clip --> write["📝 Finding page"]
```

➡️ Next: [run it yourself](run-it-yourself.md) or [add a page](add-a-page.md).
