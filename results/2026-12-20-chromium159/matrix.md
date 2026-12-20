# What phone screen readers say on USWDS 3.14.0 components

Run of 2026-12-20-chromium159. Raw walks: [`raw/`](raw/). Every walk goes from the top of the page to the "Fixture end" marker. Pages are named as in [`fixtures/`](../../fixtures/): `fixed/` pages have a candidate fix, `variants/` pages isolate a cause.

Each page was opened and walked with "next" (swipe right) from the top. A line ending in "…" was cut short by the screen reader's automation API.

## TalkBack 17.0.0.889642762 · Chromium 159.0.8154.0 · android 17

Read to the end, with all runs identical, on **25 of 25** pages.

| Page | Runs that agree | Steps | How the walk ended |
|---|---|---|---|
| accordion | 3/3 | 14 | end-marker |
| alert | 3/3 | 27 | end-marker |
| banner | 3/3 | 5 | end-marker |
| button | 3/3 | 14 | end-marker |
| character-count | 3/3 | 16 | end-marker |
| character-count-prefilled | 3/3 | 16 | end-marker |
| checkbox | 3/3 | 24 | end-marker |
| combo-box | 3/3 | 10 | end-marker |
| date-picker | 3/3 | 10 | end-marker |
| file-input | 3/3 | 15 | end-marker |
| fixed/character-count-prefilled | 3/3 | 16 | end-marker |
| fixed/checkbox | 3/3 | 20 | end-marker |
| fixed/combo-box | 3/3 | 9 | end-marker |
| fixed/file-input | 3/3 | 15 | end-marker |
| fixed/radio-buttons | 3/3 | 19 | end-marker |
| modal | 3/3 | 8 | end-marker |
| navigation | 3/3 | 5 | end-marker |
| radio-buttons | 3/3 | 19 | end-marker |
| select | 3/3 | 8 | end-marker |
| text-input | 3/3 | 10 | end-marker |
| tooltip | 3/3 | 10 | end-marker |
| variants/checkbox-causes | 3/3 | 27 | end-marker |
| variants/checkbox-controls | 3/3 | 10 | end-marker |
| variants/combo-box-controls | 3/3 | 20 | end-marker |
| variants/tooltip-causes | 3/3 | 13 | end-marker |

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
You can enter up to 25 characters This is an input with a character counter.. Text input. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
You can enter up to 25 characters
25 characters allowed
Textarea
This is a textarea with a character counter.
You can enter up to 50 characters This is a textarea with a character counter.. Textarea. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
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
Washington. Text input. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
You can enter up to 25 characters
25 characters allowed
Textarea
This is a textarea with a character counter.
Lorem ipsum dolor sit amet. Textarea. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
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
Select any historical figure. In Select any historical figure
checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
Sojourner Truth
Frederick Douglass. Check box | (hint) Double-tap to toggle
Frederick Douglass
Booker T. Washington. Check box | (hint) Double-tap to toggle
Booker T. Washington
George Washington Carver. Check box. disabled
George Washington Carver
Tile. heading 3. Out of Select any historical figure
Select any historical figure. In Select any historical figure
checked. Sojourner Truth This is optional text that can be used to describe the label in more detail.. Check box | (hint) Double-tap to toggle
Sojourner TruthThis is optional text that can be used to describe the label in more detail.
Frederick Douglass. Check box | (hint) Double-tap to toggle
Booker T. Washington. Check box | (hint) Double-tap to toggle
George Washington Carver. Check box. disabled
Native HTML. heading 2. Out of Select any historical figure
Select any historical figure. In Select any historical figure
checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
Frederick Douglass. Check box | (hint) Double-tap to toggle
Fixture end. Out of Select any historical figure
```

### combo-box

```
Fixture start: combo box. heading 1
USWDS combo box. heading 2
Select a fruit
collapsed. Select a fruit. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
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
mm/dd/yyyy. Appointment date. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Toggle calendar. menu pop up button | (hint) Double-tap to activate
Native HTML. heading 2
Appointment date
Appointment date. date picker | (hint) Double-tap to activate | Detected: Text, "mm/dd/yyyy".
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
No file chosen. Input accepts a single file: No file chosen. Button | (hint) Double-tap to activate
Fixture end
```

### fixed/character-count-prefilled

```
Fixture start: character count prefilled. heading 1
USWDS character count prefilled. heading 2
Text input
This is an input with a character counter.
Washington. Text input. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
You can enter up to 25 characters
15 characters left
Textarea
This is a textarea with a character counter.
Lorem ipsum dolor sit amet. Textarea. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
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
Select any historical figure. In Select any historical figure
checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
Frederick Douglass. Check box | (hint) Double-tap to toggle
Booker T. Washington. Check box | (hint) Double-tap to toggle
George Washington Carver. Check box. disabled
Tile. heading 3. Out of Select any historical figure
Select any historical figure. In Select any historical figure
checked. Sojourner Truth This is optional text that can be used to describe the label in more detail.. Check box | (hint) Double-tap to toggle
Sojourner TruthThis is optional text that can be used to describe the label in more detail.
Frederick Douglass. Check box | (hint) Double-tap to toggle
Booker T. Washington. Check box | (hint) Double-tap to toggle
George Washington Carver. Check box. disabled
Native HTML. heading 2. Out of Select any historical figure
Select any historical figure. In Select any historical figure
checked. Sojourner Truth. Check box | (hint) Double-tap to toggle
Frederick Douglass. Check box | (hint) Double-tap to toggle
Fixture end. Out of Select any historical figure
```

### fixed/combo-box

```
Fixture start: combo box. heading 1
USWDS combo box. heading 2
Select a fruit
collapsed. Select a fruit. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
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
Choose from folder. No file chosen. Input accepts a single file: No file chosen. Button | (hint) Double-tap to activate
Input accepts only specific file types. heading 3
Input accepts only specific file types
Select PDF or TXT files
No files selected.
Select PDF or TXT files Choose from folder. No file chosen. Input accepts only specific file types: No file chosen. Button | (hint) Double-tap to activate
Native HTML. heading 2
Input accepts a single file
No file chosen. Input accepts a single file: No file chosen. Button | (hint) Double-tap to activate
Fixture end
```

### fixed/radio-buttons

```
Fixture start: radio buttons. heading 1
USWDS radio buttons. heading 2
Default. heading 3
Select one historical figure. In Select one historical figure
Checked. In group, option 1 of 4. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 4. Frederick Douglass. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 3 of 4. Booker T. Washington. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 4 of 4. George Washington Carver. Radio button. disabled
Tile. heading 3. Out of Select one historical figure
Select one historical figure. In Select one historical figure
Checked. In group, option 1 of 4. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 4. Frederick Douglass This is optional text that can be used to describe the label in more detail.. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 3 of 4. Booker T. Washington. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 4 of 4. George Washington Carver. Radio button. disabled
Native HTML. heading 2. Out of Select one historical figure
Select one historical figure. In Select one historical figure
Checked. In group, option 1 of 2. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 2. Frederick Douglass. Radio button | (hint) Double-tap to toggle
Fixture end. Out of Select one historical figure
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
Select one historical figure. In Select one historical figure
Checked. In group, option 1 of 4. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 4. Frederick Douglass. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 3 of 4. Booker T. Washington. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 4 of 4. George Washington Carver. Radio button. disabled
Tile. heading 3. Out of Select one historical figure
Select one historical figure. In Select one historical figure
Checked. In group, option 1 of 4. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 4. Frederick Douglass This is optional text that can be used to describe the label in more detail.. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 3 of 4. Booker T. Washington. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 4 of 4. George Washington Carver. Radio button. disabled
Native HTML. heading 2. Out of Select one historical figure
Select one historical figure. In Select one historical figure
Checked. In group, option 1 of 2. Sojourner Truth. Radio button | (hint) Double-tap to toggle
Not checked. In group, option 2 of 2. Frederick Douglass. Radio button | (hint) Double-tap to toggle
Fixture end. Out of Select one historical figure
```

### select

```
Fixture start: select. heading 1
USWDS select. heading 2
Dropdown label
collapsed. - Select -. Dropdown label. menu pop up button | (hint) Double-tap to activate. Actions available, use Tap with 3 fingers to view
Native HTML. heading 2
Dropdown label
collapsed. - Select -. Dropdown label. menu pop up button | (hint) Double-tap to activate. Actions available, use Tap with 3 fingers to view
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
collapsed. Fruit A. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
(nothing)
Toggle the dropdown list. Button | (hint) Double-tap to activate
B. Separator hidden. heading 2
Fruit B
collapsed. Fruit B. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view | Detected: Text, "<".
(nothing)
Toggle the dropdown list. Button | (hint) Double-tap to activate
C. Wrappers not focusable. heading 2
Fruit C
collapsed. Fruit C. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view
Toggle the dropdown list. Button | (hint) Double-tap to activate
D. Both. heading 2
Fruit D
collapsed. Fruit D. Edit box | (hint) Double-tap to edit text. Actions available, use Tap with 3 fingers to view | Detected: Text, "<".
Toggle the dropdown list. Button | (hint) Double-tap to activate
Fixture end
```

### variants/tooltip-causes

```
Fixture start: tooltip causes. heading 1
A. USWDS tooltip, as shipped. heading 2
Top. Show A. Button | (hint) Double-tap to activate
B. Plain button, aria-describedby to visible text. heading 2
Top. Show B. Button | (hint) Double-tap to activate
Top
C. Plain button, aria-describedby to a hidden role=tooltip. heading 2
Top. Show C. Button | (hint) Double-tap to activate
D. Plain button, aria-description. heading 2
Top. Show D. Button | (hint) Double-tap to activate
E. Plain button, title. heading 2
Show E. Button. Top | (hint) Double-tap to activate
Fixture end
```

