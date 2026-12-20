# How it works

The study is a small pipeline. Each folder does one job and hands its output to the next.

```mermaid
flowchart TB
    site["designsystem.digital.gov<br/>official examples"]
    subgraph repo ["this repo"]
      catalog["catalog/<br/>pages, scenarios, fixes, cause pages"]
      build["build/<br/>fetch + render"]
      fixtures["fixtures/<br/>HTML pages + USWDS 3.14.0"]
      run["run/<br/>walk · matrix · report · clip · focus"]
      results["results/&lt;run&gt;/<br/>raw walks, matrix, clips"]
      findings["findings/<br/>one page per finding"]
    end
    talkover["mweb-talkover<br/>TalkBack + VoiceOver"]

    site -- "npm run fetch" --> catalog
    catalog -- "npm run build" --> build --> fixtures
    fixtures --> run
    run <--> talkover
    run --> results
    results -. "read and written up by a person" .-> findings
```

## The parts and their contracts

| Folder | Its one job | May import | Never does |
|---|---|---|---|
| `catalog/` | Says **what** is tested. Plain data, with JSDoc types in [`index.mjs`](../catalog/index.mjs) | nothing | Touch the disk layout or a phone |
| `build/` | Turns the catalog into HTML. [`render.mjs`](../build/render.mjs) is pure: same catalog, same pages | `catalog/` | Talk to a phone |
| `run/` | Opens pages on a phone and saves what was said | `catalog/`, mweb-talkover's `/client` and `/tools` | Change pages |
| `findings/` | Explains what the results mean | — | Hold data that is not in `results/` |

Inside `run/`:

| File | Role |
|---|---|
| [`runs.mjs`](../run/runs.mjs) | Paths, run-folder names, building `matrix.md`. No phone, so tests import it |
| [`phone.mjs`](../run/phone.mjs) | Command-line checks, and `withPhone()`: the only place that starts servers. Always cleans up, also on Ctrl-C |
| [`provenance.mjs`](../run/provenance.mjs) | Writes `run.json`: which tool versions made a run |
| `walk` · `matrix` · `report` · `clip` · `focus` · `compare` | One command each. Exit 0 = success, 1 = a walk failed or stopped early, 2 = bad command line |

Tests keep these borders ([`test/boundaries.test.mjs`](../test/boundaries.test.mjs)), check that every `run/` script parses and imports only names that exist, check that `npm run build` reproduces `fixtures/` exactly, and check the saved results ([data](data.md)).

## What a page looks like

Every page has the same four parts, so every walk is comparable:

```
Fixture start: checkbox        ← where the walk begins
USWDS checkbox                 ← the official example, copied unchanged
Native HTML                    ← a plain HTML twin with the same labels
Fixture end                    ← where the walk stops
```

## What happens in one walk

```mermaid
sequenceDiagram
    autonumber
    participant W as run/walk.mjs
    participant H as Page server (fixtures/, 127.0.0.1)
    participant S as mweb-talkover (AT Driver server)
    participant E as Emulator or Simulator
    W->>H: serve fixtures/ on a random local port
    W->>S: start, connect over WebSocket, new session
    S->>E: turn the screen reader on
    S-->>W: capabilities: screen reader, version, browser
    W->>S: open fixtures/checkbox.html
    S->>E: open the URL in Chrome or Safari
    E->>H: GET /checkbox.html
    loop until "Fixture end" is said
        W->>S: next
        alt Android
            S->>E: swipe right
            E-->>S: TalkBack's speech, from its log
        else iOS
            S->>E: next item, through a UI test
            E-->>S: VoiceOver's last phrase
        end
        S-->>W: what was said, with hint and cut flags
    end
    W->>S: close (screen reader off)
```

`npm run matrix` does this for every page, 3 times, and saves each walk. `npm run report` builds `matrix.md` and says which pages were repeatable.

## From "that sounds odd" to a finding

```mermaid
flowchart LR
    odd["USWDS sounds different<br/>from the plain twin"] --> repeat["Same in all 3 repeats?"]
    repeat --> cause["Cause page:<br/>change one thing at a time"]
    cause --> fix["Fixed page:<br/>same page + one fix"]
    fix --> clip["Before and after clips"]
    clip --> write["Finding page"]
    write --> check["Already reported?"]
```

Next: [run it yourself](run-it-yourself.md), [add a page](add-a-page.md), or [data and terms](data.md).
