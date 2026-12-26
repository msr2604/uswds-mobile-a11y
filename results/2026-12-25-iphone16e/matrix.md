# What phone screen readers say on USWDS 3.14.0 components

Run of 2026-12-25-iphone16e. Raw walks: [`raw/`](raw/). Every walk goes from the top of the page to the "Fixture end" marker. Pages are named as in [`fixtures/`](../../fixtures/): `fixed/` pages have a candidate fix, `variants/` pages isolate a cause.

Each page was opened and walked with "next" (swipe right) from the top. A line ending in "…" was cut short by the screen reader's automation API.

## VoiceOver 27.2.1 · Safari · ios 27.2.1

Read to the end, with all runs identical, on **3 of 3** pages.

| Page | Runs that agree | Steps | How the walk ended |
|---|---|---|---|
| character-count-prefilled | 3/3 | 15 | end-marker |
| combo-box | 3/3 | 7 | end-marker |
| file-input | 3/3 | 14 | end-marker |

### character-count-prefilled

```
Safari Fixture start: character count prefilled Heading level 1 …
USWDS character count prefilled Heading level 2
Text input
This is an input with a character counter.
Text input description You can enter up to 25 characters This is…
You can enter up to 25 characters
25 characters allowed
Textarea
This is a textarea with a character counter.
Textarea description You can enter up to 50 characters This is a…
You can enter up to 50 characters
50 characters allowed
Native HTML Heading level 2
Text input Text field Double tap to edit.
Fixture end end, main
```

### combo-box

```
Safari Fixture start: combo box Heading level 1 main, Landmark
USWDS combo box Heading level 2
Select a fruit Text field Combo box List box pop up Collapsed Do…
Toggle the dropdown list Button
Native HTML Heading level 2
Select a fruit Text field List box pop up Double tap to edit.
Fixture end end, main
```

### file-input

```
Safari Fixture start: file input Heading level 1 main, Landmark
USWDS file input Heading level 2
Input accepts a single file Heading level 3
Input accepts a single file
No file selected.
Choose from folder no file selected Button
Input accepts only specific file types Heading level 3
Input accepts only specific file types
Select PDF or TXT files
No files selected.
Choose from folder description Select PDF or TXT files no files …
Native HTML Heading level 2
Input accepts a single file no file selected Button
Fixture end end, main
```

