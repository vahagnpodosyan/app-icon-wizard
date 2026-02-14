/**
 * Properties that should be joined rather than overwritten when multiple
 * effect layers contribute to the same CSS property.
 */
const COMMA_JOIN = new Set(['textShadow']);
const SPACE_JOIN = new Set(['filter', 'transform']);

/**
 * Merge an array of partial CSS style objects into one.
 * - textShadow values are comma-joined (Shadow + Glow + Emboss all contribute).
 * - filter and transform values are space-joined.
 * - All other properties: last-write-wins.
 */
export function composeStyles(partials) {
  const merged = {};
  const commaBuffers = {};
  const spaceBuffers = {};

  for (const style of partials) {
    for (const [prop, value] of Object.entries(style)) {
      if (COMMA_JOIN.has(prop)) {
        if (!commaBuffers[prop]) commaBuffers[prop] = [];
        commaBuffers[prop].push(value);
      } else if (SPACE_JOIN.has(prop)) {
        if (!spaceBuffers[prop]) spaceBuffers[prop] = [];
        spaceBuffers[prop].push(value);
      } else {
        merged[prop] = value;
      }
    }
  }

  for (const [prop, values] of Object.entries(commaBuffers)) {
    merged[prop] = values.join(', ');
  }
  for (const [prop, values] of Object.entries(spaceBuffers)) {
    merged[prop] = values.join(' ');
  }

  return merged;
}

/**
 * CSS properties that effect layers may set — used to reset before reapplying.
 */
const EFFECT_PROPERTIES = [
  'textShadow',
  'webkitTextStroke',
  'webkitTextFillColor',
  'webkitBackgroundClip',
  'backgroundClip',
  'filter',
  'transform',
  'mixBlendMode',
  'opacity',
];

/**
 * Reset all effect-related CSS properties on an element.
 */
export function resetEffectStyles(element) {
  for (const prop of EFFECT_PROPERTIES) {
    element.style[prop] = '';
  }
  // Reset background only if gradient-fill was applied (has backgroundClip: text)
  if (element.style.background) {
    element.style.background = '';
  }
}

/**
 * Apply a merged style object to an element.
 */
export function applyStyles(element, styles) {
  for (const [prop, value] of Object.entries(styles)) {
    element.style[prop] = value;
  }
}
