// The components under test: one page each.
// slug: the component's page on designsystem.digital.gov. variants: which examples to take, by their heading.
// block: which "Code" panel (default: the first). native: a plain HTML version with the same labels, for comparison.
export const PAGES = {
  accordion: { slug: 'accordion', variants: ['Borderless'], native: `
<details open><summary>First Amendment</summary><p>Congress shall make no law respecting an establishment of religion.</p></details>
<details><summary>Second Amendment</summary><p>A well regulated Militia, being necessary to the security of a free State.</p></details>` },
  alert: { slug: 'alert', variants: ['Standard alerts'], native: `
<div role="status"><strong>Informative status</strong> Lorem ipsum dolor sit amet.</div>` },
  banner: { slug: 'banner', variants: ['.gov domains'] },
  button: { slug: 'button', variants: ['Default'], native: `
<button type="button">Default</button>
<button type="button" disabled>Disabled</button>` },
  'character-count': { slug: 'character-count', native: `
<label for="n-cc">Text input</label> <input id="n-cc" maxlength="25">` },
  checkbox: { slug: 'checkbox', variants: ['Default', 'Tile'], native: `
<fieldset><legend>Select any historical figure</legend>
<input id="n-truth" type="checkbox" checked> <label for="n-truth">Sojourner Truth</label><br>
<input id="n-douglass" type="checkbox"> <label for="n-douglass">Frederick Douglass</label>
</fieldset>` },
  'combo-box': { slug: 'combo-box', native: `
<label for="n-fruit">Select a fruit</label>
<input id="n-fruit" list="n-fruits">
<datalist id="n-fruits"><option value="Apple"><option value="Apricot"><option value="Avocado"></datalist>` },
  'date-picker': { slug: 'date-picker', native: `
<label for="n-date">Appointment date</label> <input id="n-date" type="date">` },
  'file-input': { slug: 'file-input', variants: ['Input accepts a single file', 'Input accepts only specific file types'], native: `
<label for="n-file">Input accepts a single file</label> <input id="n-file" type="file">` },
  navigation: { slug: 'header', block: 0 },
  modal: { slug: 'modal', native: `
<button type="button" onclick="document.getElementById('n-dialog').showModal()">Open native dialog</button>
<dialog id="n-dialog" aria-labelledby="n-dialog-h">
  <h2 id="n-dialog-h">Are you sure you want to continue?</h2>
  <p>You have unsaved changes that will be lost.</p>
  <form method="dialog"><button>Go back</button></form>
</dialog>` },
  'radio-buttons': { slug: 'radio-buttons', variants: ['Default', 'Tile'], native: `
<fieldset><legend>Select one historical figure</legend>
<input id="n-truth" type="radio" name="n" checked> <label for="n-truth">Sojourner Truth</label><br>
<input id="n-douglass" type="radio" name="n"> <label for="n-douglass">Frederick Douglass</label>
</fieldset>` },
  select: { slug: 'select', native: `
<label for="n-options">Dropdown label</label>
<select id="n-options"><option value="">- Select -</option><option>Option A</option><option>Option B</option></select>` },
  'text-input': { slug: 'text-input', native: `
<label for="n-text">Text input label</label> <input id="n-text">` },
  tooltip: { slug: 'tooltip', variants: ['Standard tooltip'], native: `
<p><button type="button" title="Top">Show on top</button></p>` },
};
