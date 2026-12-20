# What phone screen readers say on USWDS 3.14.0 components

Run of 2026-12-06. Raw walks: [`raw/`](raw/). Every walk goes from the top of the page to the "Fixture end" marker. Pages are named as in [`fixtures/`](../../fixtures/): `fixed/` pages have a candidate fix, `variants/` pages isolate a cause.

Each page was opened and walked with "next" (swipe right) from the top. A line ending in "…" was cut short by the screen reader's automation API.

## TalkBack 17.0.0.889642762 · Chrome 145.0.7632.218 · android 17

Read to the end, with all runs identical, on **23 of 24** pages.

| Page | Runs that agree | Steps | How the walk ended |
|---|---|---|---|
| accordion | 3/3 | 14 | end-marker |
| alert | 3/3 | 27 | end-marker |
| banner | 3/3 | 5 | end-marker |
| button | 3/3 | 14 | end-marker |
| character-count | 3/3 | 16 | end-marker |
| character-count-prefilled | 3/3 | 16 | end-marker |
| checkbox | 3/3 | 24 | end-marker |
| combo-box | 3/3 | 11 | end-marker |
| date-picker | 3/3 | 10 | end-marker |
| file-input | 2/3 | 15 | end-marker |
| fixed/character-count-prefilled | 3/3 | 16 | end-marker |
| fixed/checkbox | 3/3 | 20 | end-marker |
| fixed/combo-box | 3/3 | 9 | end-marker |
| fixed/file-input | 3/3 | 15 | end-marker |
| fixed/radio-buttons | 3/3 | 20 | end-marker |
| modal | 3/3 | 8 | end-marker |
| navigation | 3/3 | 5 | end-marker |
| radio-buttons | 3/3 | 24 | end-marker |
| select | 3/3 | 8 | end-marker |
| text-input | 3/3 | 10 | end-marker |
| tooltip | 3/3 | 10 | end-marker |
| variants/checkbox-causes | 3/3 | 27 | end-marker |
| variants/checkbox-controls | 3/3 | 10 | end-marker |
| variants/combo-box-controls | 3/3 | 22 | end-marker |

### accordion

```
Fixture start: accordion. heading 1
USWDS accordion. heading 2
Borderless. heading 3
fully expanded. First Amendment. Button | (hint) Double-tap to activate. Actions available, use Tap with 3 fingers to view
Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.
collapsed. Second Amendment. Button | (hint) Double-tap to activate. Actions available, use Tap with 3 fingers to view
collapsed. Third Amendment. Button | (hint) Double-tap to activate. Actions available, swipe up or swipe down and double-tap to activate. 
collapsed. Fourth Amendment. Button | (hint) Double-tap to activate. Actions available, swipe up or swipe down and double-tap to activate. 
collapsed. Fifth Amendment. Button | (hint) Double-tap to activate. Actions available, swipe up or swipe down and double-tap to activate. 
Native HTML. heading 2
fully expanded. First Amendment. disclosure triangle | (hint) Double-tap to activate. Actions available, use Tap with 3 fingers to view
Congress shall make no law respecting an establishment of religion.
collapsed. Second Amendment. disclosure triangle | (hint) Double-tap to activate. Actions available, use Tap with 3 fingers to view
Fixture end
```

### alert

```
Fixture start: alert. heading 1
USWDS alert. heading 2
Standard alerts. heading 3
Informative status. heading 4
Lorem ipsum dolor sit amet, 
consectetur adipiscing. link | (hint) Double-tap to activate
 elit, sed do eiusmod.
Warning status. heading 4
Lorem ipsum dolor sit amet, 
consectetur adipiscing. link | (hint) Double-tap to activate
 elit, sed do eiusmod.
Success status. heading 4
Lorem ipsum dolor sit amet, 
consectetur adipiscing. link | (hint) Double-tap to activate
 elit, sed do eiusmod.
Error status. heading 4
Lorem ipsum dolor sit amet, 
consectetur adipiscing. link | (hint) Double-tap to activate
 elit, sed do eiusmod.
Emergency status. heading 4
Lorem ipsum dolor sit amet, 
consectetur adipiscing. link | (hint) Double-tap to activate
 elit, sed do eiusmod.
Native HTML. heading 2
Informative status
 Lorem ipsum dolor sit amet.
Fixture end
```

### banner

```
Fixture start: banner. heading 1
USWDS banner. heading 2
.gov domains. heading 3
collapsed. Here’s how you know. Button. In Official website of the United States government | (hint) Double-tap to activate. Actions available, use Tap with 3 fingers to view
Fixture end. Out of Official website of the United States government
```

### button

```
Fixture start: button. heading 1
USWDS button. heading 2
Default. heading 3
Default. Button | (hint) Double-tap to activate
Hover. Button | (hint) Double-tap to activate
Active. Button | (hint) Double-tap to activate
Focus. Button | (hint) Double-tap to activate
Disabled. Button. disabled
aria-disabled. Button. disabled
Unstyled button. Button | (hint) Double-tap to activate
Native HTML. heading 2
Default. Button | (hint) Double-tap to activate
Disabled. Button. disabled
Fixture end
```

### character-count

```
Fixture start: character count. heading 1
USWDS character count. heading 2
Text input
This is an input with a character counter.
Text input You can enter up to 25 characters This is an input with a character counter.. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
You can enter up to 25 characters
25 characters allowed
Textarea
This is a textarea with a character counter.
Textarea You can enter up to 50 characters This is a textarea with a character counter.. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
You can enter up to 50 characters
50 characters allowed
Native HTML. heading 2
Text input
Text input. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Fixture end
```

### character-count-prefilled

```
Fixture start: character count prefilled. heading 1
USWDS character count prefilled. heading 2
Text input
This is an input with a character counter.
Washington. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
You can enter up to 25 characters
25 characters allowed
Textarea
This is a textarea with a character counter.
Lorem ipsum dolor sit amet. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
You can enter up to 50 characters
50 characters allowed
Native HTML. heading 2
Text input
Text input. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Fixture end
```

### checkbox

```
Fixture start: checkbox. heading 1
USWDS checkbox. heading 2
Default. heading 3
Select any historical figure
checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
Sojourner Truth
Frederick Douglass. Check box | (hint) Double-tap to toggle
Frederick Douglass
Booker T. Washington. Check box | (hint) Double-tap to toggle
Booker T. Washington
George Washington Carver. Check box. disabled
George Washington Carver
Tile. heading 3
Select any historical figure
checked. Sojourner Truth This is optional text that can be used to describe the label in more detail.. Check box | (hint) Double-tap to toggle
Sojourner TruthThis is optional text that can be used to describe the label in more detail.
Frederick Douglass. Check box | (hint) Double-tap to toggle
Booker T. Washington. Check box | (hint) Double-tap to toggle
George Washington Carver. Check box. disabled
Native HTML. heading 2
Select any historical figure
checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
Frederick Douglass. Check box | (hint) Double-tap to toggle
Fixture end
```

### combo-box

```
Fixture start: combo box. heading 1
USWDS combo box. heading 2
Select a fruit
Select a fruit. collapsed. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
(nothing)
(nothing)
Toggle the dropdown list. Button | (hint) Double-tap to activate
Native HTML. heading 2
Select a fruit
Select a fruit. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Fixture end
```

### date-picker

```
Fixture start: date picker. heading 1
USWDS date picker. heading 2
Appointment date
mm/dd/yyyy
Appointment date mm/dd/yyyy. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Toggle calendar. menu pop up button | (hint) Double-tap to activate
Native HTML. heading 2
Appointment date
Appointment date. date picker | (hint) Double-tap to activate
Fixture end
```

### file-input

```
Fixture start: file input. heading 1
USWDS file input. heading 2
Input accepts a single file. heading 3
Input accepts a single file
No file selected.
Choose from folder: No file chosen. Button | (hint) Double-tap to activate
Input accepts only specific file types. heading 3
Input accepts only specific file types
Select PDF or TXT files
No files selected.
Select PDF or TXT files. Choose from folder: No file chosen. Button | (hint) Double-tap to activate
Native HTML. heading 2
Input accepts a single file
Input accepts a single file: No file chosen. No file chosen. Button | (hint) Double-tap to activate
Fixture end
```

Differs in 1 run(s): step 1: "Your connection to this site is not secure. View site information | (hint) Double-tap to View site information. Double-tap and hold to long press" instead of "Fixture start: file input. heading 1"; step 2: "10.0.2.2:8771/file-input.html?run=3-1796628030283. Edit box | (hint) Double-tap to edit text. Double-tap and hold to long press. Actions available, use Tap with 3 fingers to view" instead of "USWDS file input. heading 2"; step 3: "New tab. Button | (hint) Double-tap to activate. Double-tap and hold to long press" instead of "Input accepts a single file. heading 3" (+18 more)

### fixed/character-count-prefilled

```
Fixture start: character count prefilled. heading 1
USWDS character count prefilled. heading 2
Text input
This is an input with a character counter.
Washington. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
You can enter up to 25 characters
15 characters left
Textarea
This is a textarea with a character counter.
Lorem ipsum dolor sit amet. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
You can enter up to 50 characters
24 characters left
Native HTML. heading 2
Text input
Text input. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Fixture end
```

### fixed/checkbox

```
Fixture start: checkbox. heading 1
USWDS checkbox. heading 2
Default. heading 3
Select any historical figure
checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
Frederick Douglass. Check box | (hint) Double-tap to toggle
Booker T. Washington. Check box | (hint) Double-tap to toggle
George Washington Carver. Check box. disabled
Tile. heading 3
Select any historical figure
checked. Sojourner Truth This is optional text that can be used to describe the label in more detail.. Check box | (hint) Double-tap to toggle
Sojourner TruthThis is optional text that can be used to describe the label in more detail.
Frederick Douglass. Check box | (hint) Double-tap to toggle
Booker T. Washington. Check box | (hint) Double-tap to toggle
George Washington Carver. Check box. disabled
Native HTML. heading 2
Select any historical figure
checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
Frederick Douglass. Check box | (hint) Double-tap to toggle
Fixture end
```

### fixed/combo-box

```
Fixture start: combo box. heading 1
USWDS combo box. heading 2
Select a fruit
Select a fruit. collapsed. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Toggle the dropdown list. Button | (hint) Double-tap to activate
Native HTML. heading 2
Select a fruit
Select a fruit. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Fixture end
```

### fixed/file-input

```
Fixture start: file input. heading 1
USWDS file input. heading 2
Input accepts a single file. heading 3
Input accepts a single file
No file selected.
Input accepts a single file: No file chosen Choose from folder. No file chosen. Button | (hint) Double-tap to activate
Input accepts only specific file types. heading 3
Input accepts only specific file types
Select PDF or TXT files
No files selected.
Input accepts only specific file types: No file chosen Select PDF or TXT files Choose from folder. No file chosen. Button | (hint) Double-tap to activate
Native HTML. heading 2
Input accepts a single file
Input accepts a single file: No file chosen. No file chosen. Button | (hint) Double-tap to activate
Fixture end
```

### fixed/radio-buttons

```
Fixture start: radio buttons. heading 1
USWDS radio buttons. heading 2
Default. heading 3
Select one historical figure
Checked. In group, option 1 of 4. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 4. Frederick Douglass. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 3 of 4. Booker T. Washington. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 4 of 4. George Washington Carver. Radio button. disabled
Tile. heading 3
Select one historical figure
Checked. In group, option 1 of 4. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 4. Frederick Douglass This is optional text that can be used to describe the label in more detail.. Radio button | (hint) Double-tap to toggle
Frederick DouglassThis is optional text that can be used to describe the label in more detail.
Not checked. In group, option 3 of 4. Booker T. Washington. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 4 of 4. George Washington Carver. Radio button. disabled
Native HTML. heading 2
Select one historical figure
Checked. In group, option 1 of 2. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 2. Frederick Douglass. Radio button | (hint) Double-tap to toggle
Fixture end
```

### modal

```
Fixture start: modal. heading 1
USWDS modal. heading 2
Open default modal. Button | (hint) Double-tap to activate
Open large modal. Button | (hint) Double-tap to activate
Open modal with forced action. Button | (hint) Double-tap to activate
Native HTML. heading 2
Open native dialog. Button | (hint) Double-tap to activate
Fixture end
```

### navigation

```
Fixture start: navigation. heading 1
USWDS navigation. heading 2
<Project title>. link | (hint) Double-tap to activate
MENU. Button | (hint) Double-tap to activate
Fixture end
```

### radio-buttons

```
Fixture start: radio buttons. heading 1
USWDS radio buttons. heading 2
Default. heading 3
Select one historical figure
Checked. In group, option 1 of 4. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Sojourner Truth
Not checked. In group, option 2 of 4. Frederick Douglass. Radio button | (hint) Double-tap to toggle
Frederick Douglass
Not checked. In group, option 3 of 4. Booker T. Washington. Radio button | (hint) Double-tap to toggle
Booker T. Washington
Not checked. In group, option 4 of 4. George Washington Carver. Radio button. disabled
George Washington Carver
Tile. heading 3
Select one historical figure
Checked. In group, option 1 of 4. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 4. Frederick Douglass This is optional text that can be used to describe the label in more detail.. Radio button | (hint) Double-tap to toggle
Frederick DouglassThis is optional text that can be used to describe the label in more detail.
Not checked. In group, option 3 of 4. Booker T. Washington. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 4 of 4. George Washington Carver. Radio button. disabled
Native HTML. heading 2
Select one historical figure
Checked. In group, option 1 of 2. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 2. Frederick Douglass. Radio button | (hint) Double-tap to toggle
Fixture end
```

### select

```
Fixture start: select. heading 1
USWDS select. heading 2
Dropdown label
Dropdown label. collapsed. - Select -. menu pop up button | (hint) Double-tap to activate. Actions available, use Tap with 3 fingers to view
Native HTML. heading 2
Dropdown label
Dropdown label. collapsed. - Select -. menu pop up button | (hint) Double-tap to activate. Actions available, use Tap with 3 fingers to view
Fixture end
```

### text-input

```
Fixture start: text input. heading 1
USWDS text input. heading 2
Text input label
Text input label. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Text area label
Text area label. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Native HTML. heading 2
Text input label
Text input label. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Fixture end
```

### tooltip

```
Fixture start: tooltip. heading 1
USWDS tooltip. heading 2
Standard tooltip. heading 3
Top. Show on top. Button | (hint) Double-tap to activate
Right. Show on right. Button | (hint) Double-tap to activate
Left. Show on left. Button | (hint) Double-tap to activate
Bottom. Show on bottom. Button | (hint) Double-tap to activate
Native HTML. heading 2
Show on top. Button. Top | (hint) Double-tap to activate
Fixture end
```

### variants/checkbox-causes

```
Fixture start: checkbox causes. heading 1
A. As shipped. heading 2
Apple. Check box | (hint) Double-tap to toggle
Apple
B. Label display block. heading 2
Banana. Check box | (hint) Double-tap to toggle
C. No drawn box. heading 2
Cherry. Check box | (hint) Double-tap to toggle
Cherry
D. No label top margin. heading 2
Date. Check box | (hint) Double-tap to toggle
Date
E. Label not positioned. heading 2
Elderberry. Check box | (hint) Double-tap to toggle
Elderberry
F. No label padding. heading 2
Fig. Check box | (hint) Double-tap to toggle
Fig
G. Tile. heading 2
Grape. Check box | (hint) Double-tap to toggle
H. Block, fit content. heading 2
Honeydew. Check box | (hint) Double-tap to toggle
I. Table. heading 2
Imbe. Check box | (hint) Double-tap to toggle
J. Flex, fit content. heading 2
Jackfruit. Check box | (hint) Double-tap to toggle
Fixture end
```

### variants/checkbox-controls

```
Fixture start: checkbox controls. heading 1
A. USWDS as shipped. heading 2
Apple. Check box | (hint) Double-tap to toggle
Apple
B. Plain, input off screen. heading 2
Apple. Check box | (hint) Double-tap to toggle
C. USWDS, input over the box. heading 2
Apple. Check box | (hint) Double-tap to toggle
Apple
Fixture end
```

### variants/combo-box-controls

```
Fixture start: combo box controls. heading 1
A. As shipped. heading 2
Fruit A
Fruit A. collapsed. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
(nothing)
(nothing)
Toggle the dropdown list. Button | (hint) Double-tap to activate
B. Separator hidden. heading 2
Fruit B
Fruit B. collapsed. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
(nothing)
(nothing)
Toggle the dropdown list. Button | (hint) Double-tap to activate
C. Wrappers not focusable. heading 2
Fruit C
Fruit C. collapsed. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Toggle the dropdown list. Button | (hint) Double-tap to activate
D. Both. heading 2
Fruit D
Fruit D. collapsed. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Toggle the dropdown list. Button | (hint) Double-tap to activate
Fixture end
```

## VoiceOver 27.2 · Safari · ios 27.2

Read to the end, with all runs identical, on **23 of 23** pages.

| Page | Runs that agree | Steps | How the walk ended |
|---|---|---|---|
| accordion | 3/3 | 14 | end-marker |
| alert | 3/3 | 26 | end-marker |
| banner | 3/3 | 5 | end-marker |
| button | 3/3 | 14 | end-marker |
| character-count | 3/3 | 15 | end-marker |
| character-count-prefilled | 3/3 | 15 | end-marker |
| checkbox | 3/3 | 21 | end-marker |
| combo-box | 3/3 | 7 | end-marker |
| date-picker | 3/3 | 9 | end-marker |
| file-input | 3/3 | 14 | end-marker |
| fixed/character-count-prefilled | 3/3 | 15 | end-marker |
| fixed/checkbox | 3/3 | 21 | end-marker |
| fixed/combo-box | 3/3 | 7 | end-marker |
| fixed/file-input | 3/3 | 14 | end-marker |
| fixed/radio-buttons | 3/3 | 21 | end-marker |
| modal | 3/3 | 8 | end-marker |
| navigation | 3/3 | 5 | end-marker |
| radio-buttons | 3/3 | 21 | end-marker |
| select | 3/3 | 6 | end-marker |
| text-input | 3/3 | 7 | end-marker |
| tooltip | 3/3 | 10 | end-marker |
| variants/checkbox-controls | 3/3 | 8 | end-marker |
| variants/combo-box-controls | 3/3 | 14 | end-marker |

### accordion

```
Safari Fixture start: accordion Heading level 1 main, Landmark
USWDS accordion Heading level 2
Borderless Heading level 3
First Amendment Button Heading level 4 Expanded Double-tap to co…
Congress shall make no law respecting an establishment of religi…
Second Amendment Button Heading level 4 Collapsed Double-tap to …
Third Amendment Button Heading level 4 Collapsed Double-tap to e…
Fourth Amendment Button Heading level 4 Collapsed Double-tap to …
Fifth Amendment Button Heading level 4 Collapsed Double-tap to e…
Native HTML Heading level 2
First Amendment Button Expanded Double-tap to collapse
Congress shall make no law respecting an establishment of religi…
Second Amendment Button Collapsed Double-tap to expand
Fixture end end, main
```

### alert

```
Safari Fixture start: alert Heading level 1 main, Landmark
USWDS alert Heading level 2
Standard alerts Heading level 3
Informative status Heading level 4
Lorem ipsum dolor sit amet,
consectetur adipiscing Link
elit, sed do eiusmod.
Warning status Heading level 4
Lorem ipsum dolor sit amet,
consectetur adipiscing Link
elit, sed do eiusmod.
Success status Heading level 4
Lorem ipsum dolor sit amet,
consectetur adipiscing Link
elit, sed do eiusmod.
Error status Heading level 4
Lorem ipsum dolor sit amet,
consectetur adipiscing Link
elit, sed do eiusmod.
Emergency status Heading level 4
Lorem ipsum dolor sit amet,
consectetur adipiscing Link
elit, sed do eiusmod.
Native HTML Heading level 2
Informative status Lorem ipsum dolor sit amet.
Fixture end end, main
```

### banner

```
Safari Fixture start: banner Heading level 1 main, Landmark
USWDS banner Heading level 2
.gov domains Heading level 3
Here’s how you know Button Official website of the United States…
Fixture end end, main
```

### button

```
Safari Fixture start: button Heading level 1 main, Landmark
USWDS button Heading level 2
Default Heading level 3
Default Button
Hover Button
Active Button
Focus Button
Disabled dimmed Button
aria-disabled dimmed Button
Unstyled Button
Native HTML Heading level 2
Default Button
Disabled dimmed Button
Fixture end end, main
```

### character-count

```
Safari Fixture start: character count Heading level 1 main, Land…
USWDS character count Heading level 2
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

### checkbox

```
Safari Fixture start: checkbox Heading level 1 main, Landmark
USWDS checkbox Heading level 2
Default Heading level 3
Select any historical figure Form start
Sojourner Truth Checkbox checked Double tap to toggle setting.
Frederick Douglass Checkbox unchecked Double tap to toggle setti…
Booker T. Washington Checkbox unchecked Double tap to toggle set…
George Washington Carver dimmed Checkbox unchecked
Tile Heading level 3
Select any historical figure Form start
Sojourner Truth This is optional text that can be used to descri…
Sojourner Truth
This is optional text that can be used to describe the label in …
Frederick Douglass Checkbox unchecked Double tap to toggle setti…
Booker T. Washington Checkbox unchecked Double tap to toggle set…
George Washington Carver dimmed Checkbox unchecked
Native HTML Heading level 2
Select any historical figure Form start
Sojourner Truth Checkbox checked Double tap to toggle setting.
Frederick Douglass Checkbox unchecked Double tap to toggle setti…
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

### date-picker

```
Safari Fixture start: date picker Heading level 1 main, Landmark…
USWDS date picker Heading level 2
Appointment date
mm/dd/yyyy
Appointment date description mm/dd/yyyy Text field Double tap to…
Toggle calendar Pop up button Menu pop up Double tap to activate…
Native HTML Heading level 2
Appointment date Pop up button Double tap to activate the picker…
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

### fixed/character-count-prefilled

```
Safari Fixture start: character count prefilled Heading level 1 …
USWDS character count prefilled Heading level 2
Text input
This is an input with a character counter.
Text input description You can enter up to 25 characters This is…
You can enter up to 25 characters
15 characters left
Textarea
This is a textarea with a character counter.
Textarea description You can enter up to 50 characters This is a…
You can enter up to 50 characters
24 characters left
Native HTML Heading level 2
Text input Text field Double tap to edit.
Fixture end end, main
```

### fixed/checkbox

```
Safari Fixture start: checkbox Heading level 1 main, Landmark
USWDS checkbox Heading level 2
Default Heading level 3
Select any historical figure Form start
Sojourner Truth Checkbox checked Double tap to toggle setting.
Frederick Douglass Checkbox unchecked Double tap to toggle setti…
Booker T. Washington Checkbox unchecked Double tap to toggle set…
George Washington Carver dimmed Checkbox unchecked
Tile Heading level 3
Select any historical figure Form start
Sojourner Truth This is optional text that can be used to descri…
Sojourner Truth
This is optional text that can be used to describe the label in …
Frederick Douglass Checkbox unchecked Double tap to toggle setti…
Booker T. Washington Checkbox unchecked Double tap to toggle set…
George Washington Carver dimmed Checkbox unchecked
Native HTML Heading level 2
Select any historical figure Form start
Sojourner Truth Checkbox checked Double tap to toggle setting.
Frederick Douglass Checkbox unchecked Double tap to toggle setti…
Fixture end end, main
```

### fixed/combo-box

```
Safari Fixture start: combo box Heading level 1 main, Landmark
USWDS combo box Heading level 2
Select a fruit Text field Combo box List box pop up Collapsed Do…
Toggle the dropdown list Button
Native HTML Heading level 2
Select a fruit Text field List box pop up Double tap to edit.
Fixture end end, main
```

### fixed/file-input

```
Safari Fixture start: file input Heading level 1 main, Landmark
USWDS file input Heading level 2
Input accepts a single file Heading level 3
Input accepts a single file
No file selected.
Input accepts a single file description Choose from folder no fi…
Input accepts only specific file types Heading level 3
Input accepts only specific file types
Select PDF or TXT files
No files selected.
Input accepts only specific file types description Select PDF or…
Native HTML Heading level 2
Input accepts a single file no file selected Button
Fixture end end, main
```

### fixed/radio-buttons

```
Safari Fixture start: radio buttons Heading level 1 main, Landma…
USWDS radio buttons Heading level 2
Default Heading level 3
Select one historical figure Form start
Sojourner Truth Radio button checked 1 of 4
Frederick Douglass Radio button unchecked 2 of 4
Booker T. Washington Radio button unchecked 3 of 4
George Washington Carver dimmed Radio button unchecked 4 of 4
Tile Heading level 3
Select one historical figure Form start
Sojourner Truth Radio button checked 1 of 4
Frederick Douglass This is optional text that can be used to des…
Frederick Douglass
This is optional text that can be used to describe the label in …
Booker T. Washington Radio button unchecked 3 of 4
George Washington Carver dimmed Radio button unchecked 4 of 4
Native HTML Heading level 2
Select one historical figure Form start
Sojourner Truth Radio button checked 1 of 2
Frederick Douglass Radio button unchecked 2 of 2
Fixture end end, main
```

### modal

```
Safari Fixture start: modal Heading level 1 main, Landmark
USWDS modal Heading level 2
Open default modal Button
Open large modal Button
Open modal with forced action Button
Native HTML Heading level 2
Open native dialog Button
Fixture end end, main
```

### navigation

```
Safari Fixture start: navigation Heading level 1 main, Landmark
USWDS navigation Heading level 2
<Project title> Link
MENU Button
Fixture end end, main
```

### radio-buttons

```
Safari Fixture start: radio buttons Heading level 1 main, Landma…
USWDS radio buttons Heading level 2
Default Heading level 3
Select one historical figure Form start
Sojourner Truth Radio button checked 1 of 4
Frederick Douglass Radio button unchecked 2 of 4
Booker T. Washington Radio button unchecked 3 of 4
George Washington Carver dimmed Radio button unchecked 4 of 4
Tile Heading level 3
Select one historical figure Form start
Sojourner Truth Radio button checked 1 of 4
Frederick Douglass This is optional text that can be used to des…
Frederick Douglass
This is optional text that can be used to describe the label in …
Booker T. Washington Radio button unchecked 3 of 4
George Washington Carver dimmed Radio button unchecked 4 of 4
Native HTML Heading level 2
Select one historical figure Form start
Sojourner Truth Radio button checked 1 of 2
Frederick Douglass Radio button unchecked 2 of 2
Fixture end end, main
```

### select

```
Safari Fixture start: select Heading level 1 main, Landmark
USWDS select Heading level 2
Dropdown label - Select - Pop up button Collapsed Double tap to …
Native HTML Heading level 2
Dropdown label - Select - Pop up button Collapsed Double tap to …
Fixture end end, main
```

### text-input

```
Safari Fixture start: text input Heading level 1 main, Landmark
USWDS text input Heading level 2
Text input label Text field Double tap to edit.
Text area label Multi-line text field Double tap to edit.
Native HTML Heading level 2
Text input label Text field Double tap to edit.
Fixture end end, main
```

### tooltip

```
Safari Fixture start: tooltip Heading level 1 main, Landmark
USWDS tooltip Heading level 2
Standard tooltip Heading level 3
Show on top description Top Button
Show on right description Right Button
Show on left description Left Button
Show on bottom description Bottom Button
Native HTML Heading level 2
Show on top Button Top
Fixture end end, main
```

### variants/checkbox-controls

```
Safari Fixture start: checkbox controls Heading level 1 main, La…
A. USWDS as shipped Heading level 2
Apple Checkbox unchecked Double tap to toggle setting.
B. Plain, input off screen Heading level 2
Apple Checkbox unchecked Double tap to toggle setting.
C. USWDS, input over the box Heading level 2
Apple Checkbox unchecked Double tap to toggle setting.
Fixture end end, main
```

### variants/combo-box-controls

```
Safari Fixture start: combo box controls Heading level 1 main, L…
A. As shipped Heading level 2
Fruit A Text field Combo box List box pop up Collapsed Double ta…
Toggle the dropdown list Button
B. Separator hidden Heading level 2
Fruit B Text field Combo box List box pop up Collapsed Double ta…
Toggle the dropdown list Button
C. Wrappers not focusable Heading level 2
Fruit C Text field Combo box List box pop up Collapsed Double ta…
Toggle the dropdown list Button
D. Both Heading level 2
Fruit D Text field Combo box List box pop up Collapsed Double ta…
Toggle the dropdown list Button
Fixture end end, main
```

