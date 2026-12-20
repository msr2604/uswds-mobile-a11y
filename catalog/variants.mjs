// Cause pages: small hand-made pages in fixtures/variants/ that change one thing at a time,
// to find out which part of a component causes a finding. They are not generated.
export const VARIANTS = {
  'checkbox-causes': 'The default checkbox with one CSS property of the label changed per section, plus candidate fixes.',
  'checkbox-controls': 'An earlier test: is the off-screen input the cause of the double stop? (It is not.)',
  'tooltip-causes': 'A USWDS tooltip next to plain buttons that get the same text through aria-describedby, aria-description and title.',
  'combo-box-controls': 'The combo box with the separator hidden, the wrappers not focusable, and both.',
  'combo-box-safer-fix': 'The combo box as shipped next to the safer fix: wrappers not focusable, and pressing a button keeps focus in the text field.',
};
