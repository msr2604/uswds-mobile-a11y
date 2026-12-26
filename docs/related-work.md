# Related work

What others have already shown, and what this study adds. Every paper here was looked up and checked; none is cited for more than it says.

## Automated checks miss what screen reader users hit

| Work | What it found | How this study relates |
|---|---|---|
| Power, Freire, Petrie and Swallow, *Guidelines are only half of the story*, CHI 2012 ([doi:10.1145/2207676.2207736](https://doi.org/10.1145/2207676.2207736)) | 32 blind users on 16 websites hit 1,383 problems; only about half were covered by WCAG 2.0 success criteria | Same starting point: what a screen reader user meets is not the same as what a rule list checks. Here the "user" is a scripted swipe, not a person (see [limits](method.md#limits)) |
| Vigo, Brown and Conway, *Benchmarking web accessibility evaluation tools*, W4A 2013 ([doi:10.1145/2461121.2461124](https://doi.org/10.1145/2461121.2461124)) | Six automated checkers found 14–38% of the problems an expert review found | Why this study records what is said instead of running a checker |

## Driving a real phone screen reader to find problems

| Work | What it does | How this study relates |
|---|---|---|
| Salehnamadi, Alshayban, Lin, Branham and Malek, *Latte*, CHI 2021 ([project](https://ics.uci.edu/~seal/projects/latte/)) | Replays an app's own UI tests with TalkBack and Switch Access; a task that cannot be finished is a defect | Same idea, real TalkBack doing real moves. Latte is for native Android apps; this study is web pages in mobile browsers, and adds VoiceOver |
| Salehnamadi, Mehralian and Malek, *Groundhog*, ASE 2022 ([doi:10.1145/3551349.3556905](https://doi.org/10.1145/3551349.3556905)) | Crawls Android apps and checks each control with and without TalkBack, with a video of each failure | Groundhog asks "can this control be reached and used?". This study asks "what is said, in what order?" |
| Salehnamadi et al., *A11yPuppetry*, CHI 2023 ([project](https://ics.uci.edu/~seal/projects/a11ypuppetry/)) | Records a sighted tester's steps and replays them with assistive services, for a manual checker to review | Like the clips here: a recording a person can watch instead of reading logs |
| Zhong, Chen, Chen, Fogarty and Wobbrock, *ScreenAudit*, CHI 2025 ([arXiv:2504.02110](https://arxiv.org/abs/2504.02110)) | Drives TalkBack over app screens, collects its speech, and asks an LLM to flag errors; covered 69% of expert-found errors vs 31% for a common checker | Closest in method: TalkBack speech as the data. This study has no model in the loop. People read every transcript, and each finding is traced to a source line |

## Testing screen reader support for web components

| Work | What it does | How this study relates |
|---|---|---|
| [W3C ARIA-AT](https://aria-at.w3.org/) and its [AT Driver](https://w3c.github.io/at-driver/) protocol | Shared test plans for how screen readers should handle the ARIA Authoring Practices patterns; began with desktop readers | Uses AT Driver (through mweb-talkover). Tests one design system's real markup, not reference patterns, and on phone readers |
| [uswds/accessibility-harness](https://github.com/uswds/accessibility-harness) | USWDS's own tests with NVDA and macOS VoiceOver | Adds the phone readers it does not cover |
| [Guidepup](https://www.guidepup.dev/) | Drives desktop VoiceOver and NVDA from test code | The same job on the desktop |
| [TalkOver](https://github.com/jeltehomminga/talkover) (npm `talkover`, first published 2026-12-17) | Walks an iOS app in the Simulator with real VoiceOver and saves what it says at every stop as JSON lines | The same idea for iOS apps. It does not cover TalkBack. A separate project from mweb-talkover, despite the name |
| [mweb-talkover](https://github.com/msr2604/mweb-talkover) ([doi:10.5281/zenodo.25097864](https://doi.org/10.5281/zenodo.25097864)) | Drives TalkBack (Android emulator) and VoiceOver (iOS Simulator) over web pages and saves what they say | The tool every walk here was made with |

## What is new here

1. **A design system's own examples, walked on phones.** Prior phone work tests native apps. This study tests the official USWDS 3.14.0 markup in mobile Chrome and Safari, each page next to a plain HTML twin.
2. **Speech kept as data.** 315 transcripts with the device, reader and browser recorded, so any count here can be checked again ([data and terms](data.md)).
3. **Repeats and a browser change.** Each page is walked 3 times, and TalkBack is walked again on two newer Chromium versions with the page unchanged. That shows how much of the speech comes from the browser, not the page ([162](../results/2026-12-19-chromium162/README.md), [159](../results/2026-12-20-chromium159/README.md)).
4. **From speech back to source.** Each finding names the USWDS source line, and where possible a candidate fix that was walked.

## Not found

No published study was found that compares TalkBack and VoiceOver output for one design system's components, or that measures how a browser update alone changes what a phone screen reader says. If you know of one, please [open an issue](https://github.com/msr2604/uswds-mobile-a11y/issues).
