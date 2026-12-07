// Build the fixture pages from the official USWDS examples (fixtures/source/official-examples.json).
// usage: node scripts/build-fixtures.mjs
// Each page: "Fixture start" heading, the official example copied exactly, a native HTML comparison
// with the same labels, and a "Fixture end" marker. Generated pages say so at the top; edit this script, not them.
import fs from 'node:fs/promises';

const source = JSON.parse(await fs.readFile('fixtures/source/official-examples.json', 'utf8'));
const VENDOR = `vendor/uswds-${source.uswdsVersion}`;

// page name → which official example, which variants (by their "site-preview-heading"), and a native comparison.
const PAGES = {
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

// Scenario pages: the official example plus one stated change that real sites make.
const SCENARIOS = {
  'character-count-prefilled': {
    from: 'character-count',
    what: 'The fields already have values, as when a saved form is reopened.',
    change: (html) => html
      .replace('name="with-hint-input"', 'name="with-hint-input"\n        value="Washington"')
      .replace('></textarea>', '>Lorem ipsum dolor sit amet</textarea>'),
  },
};

// "After" pages: the same page with a candidate fix applied, so before and after differ only by the fix.
const FIXES = {
  'character-count-prefilled': {
    what: 'Count the starting value when the component starts (USWDS only counts on input). The screen-reader status is set directly: USWDS updates it through one 1.2 s debounce shared by every character count on the page, so updating two fields at once drops the first.',
    script: `window.addEventListener('load', () => {
    document.querySelectorAll('.usa-character-count__field').forEach((f) => f.dispatchEvent(new Event('input', { bubbles: true })));
    document.querySelectorAll('.usa-character-count').forEach((c) => {
      c.querySelector('.usa-character-count__sr-status').textContent = c.querySelector('.usa-character-count__status').textContent;
    });
  });`,
  },
  'file-input': {
    what: 'Keep the <label> as the name; give the instructions as a description instead of an aria-label.',
    script: `window.addEventListener('load', () => {
    document.querySelectorAll('.usa-file-input__input').forEach((input, i) => {
      const instructions = input.closest('.usa-file-input').querySelector('.usa-file-input__instructions');
      instructions.id ||= 'file-input-instructions-' + i;
      input.removeAttribute('aria-label');
      input.setAttribute('aria-describedby', ((input.getAttribute('aria-describedby') ?? '') + ' ' + instructions.id).trim());
    });
  });`,
  },
  checkbox: {
    what: 'Make the label a block that is only as wide as its text. USWDS 3.12.0 (PR #6192, fixing #6111) made it inline-block so empty space beside it is not clickable; inline-block is what makes TalkBack stop twice (cause page). block + fit-content keeps both.',
    style: `.usa-checkbox__label { display: block; width: fit-content; }
  .usa-checkbox__input--tile + .usa-checkbox__label { width: auto; }`,
  },
  'radio-buttons': {
    what: 'Same as the checkbox: a block label only as wide as its text.',
    style: `.usa-radio__label { display: block; width: fit-content; }
  .usa-radio__input--tile + .usa-radio__label { width: auto; }`,
  },
  'combo-box': {
    what: 'Make the button wrappers non-focusable (remove tabindex="-1"). Control page: this alone removes the silent stops; hiding the separator does not.',
    script: `window.addEventListener('load', () => {
    document.querySelectorAll('.usa-combo-box [class$="__wrapper"]').forEach((w) => w.removeAttribute('tabindex'));
  });`,
  },
};

function officialHtml({ slug, block = 0, variants }) {
  const html = source.examples[slug].blocks[block];
  if (!variants) return html;
  const sections = html.split(/(?=<h3 class="site-preview-heading">)/);
  const picked = sections.filter((s) => variants.some((v) => s.startsWith(`<h3 class="site-preview-heading">${v}</h3>`)));
  if (picked.length !== variants.length) throw new Error(`${slug}: expected variants ${variants.join(', ')}`);
  return picked.join('');
}

const title = (name) => name.replaceAll('-', ' ');

function page({ name, html, native, note, root = '', style = '', script = '' }) {
  const assets = html.replaceAll('/assets/img/', `${root}${VENDOR}/img/`);
  return `<!DOCTYPE html>
<!-- Generated by scripts/build-fixtures.mjs. Do not edit by hand. -->
<!-- ${note} -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>USWDS ${title(name)} fixture</title>
<link rel="stylesheet" href="${root}${VENDOR}/css/uswds.min.css">${style ? `\n<style>\n  ${style}\n</style>` : ''}
</head>
<body>
<main class="grid-container">
<h1>Fixture start: ${title(name)}</h1>
<h2>USWDS ${title(name)}</h2>
${assets.trim()}
${native ? `<h2>Native HTML</h2>${native}\n` : ''}<p id="end">Fixture end</p>
</main>
<script src="${root}${VENDOR}/js/uswds.min.js"></script>${script ? `\n<script>\n  ${script}\n</script>` : ''}
</body>
</html>
`;
}

const written = [];
const pages = {};
for (const [name, spec] of Object.entries(PAGES)) {
  const { url } = source.examples[spec.slug];
  const variants = spec.variants ? ` (${spec.variants.join(', ')})` : '';
  pages[name] = { html: officialHtml(spec), native: spec.native, note: `Official USWDS ${source.uswdsVersion} example from ${url}${variants}, fetched ${source.fetched}, unchanged.` };
}
for (const [name, s] of Object.entries(SCENARIOS)) {
  const base = pages[s.from];
  const html = s.change(base.html);
  if (html === base.html) throw new Error(`${name}: the scenario change did not apply`);
  pages[name] = { ...base, html, note: `${base.note.replace(', unchanged.', '.')} Scenario: ${s.what}` };
}

for (const [name, p] of Object.entries(pages)) {
  await fs.writeFile(`fixtures/${name}.html`, page({ name, ...p }));
  written.push(name);
}
await fs.mkdir('fixtures/fixed', { recursive: true });
for (const [name, fix] of Object.entries(FIXES)) {
  const p = pages[name];
  await fs.writeFile(`fixtures/fixed/${name}.html`, page({ name, ...p, root: '../', note: `${p.note} Candidate fix (stand-in for a USWDS change): ${fix.what}`, style: fix.style, script: fix.script }));
  written.push(`fixed/${name}`);
}

const links = Object.keys(pages).map((n) => `<li><a href="${n}.html">${title(n)}</a></li>`).join('\n');
const fixedLinks = Object.keys(FIXES).map((n) => `<li><a href="fixed/${n}.html">${title(n)} (fixed)</a></li>`).join('\n');
await fs.writeFile('fixtures/index.html', `<!DOCTYPE html>
<!-- Generated by scripts/build-fixtures.mjs. Do not edit by hand. -->
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>USWDS ${source.uswdsVersion} fixtures</title></head>
<body>
<h1>USWDS ${source.uswdsVersion} fixtures</h1>
<ul>
${links}
</ul>
<h2>With candidate fixes</h2>
<ul>
${fixedLinks}
</ul>
</body>
</html>
`);
console.log(`wrote ${written.length} pages: ${written.join(', ')}`);
