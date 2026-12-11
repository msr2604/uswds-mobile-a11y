// "After" pages: the same page with one candidate fix applied, so before and after differ only by the fix.
// A fix is a <style> or a <script> added to the page: a stand-in for a change in USWDS itself.
export const FIXES = {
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
