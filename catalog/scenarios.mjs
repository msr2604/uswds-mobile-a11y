// Scenario pages: the official example plus one stated change that real sites make.
export const SCENARIOS = {
  'character-count-prefilled': {
    from: 'character-count',
    what: 'The fields already have values, as when a saved form is reopened.',
    change: (html) => html
      .replace('name="with-hint-input"', 'name="with-hint-input"\n        value="Washington"')
      .replace('></textarea>', '>Lorem ipsum dolor sit amet</textarea>'),
  },
};
