/**
 * Extract default param values from a ConfigurableLayer's params array.
 * Returns { [key]: defaultValue } for every declared param.
 */
export function getDefaults(params) {
  const defaults = {};
  for (const param of params) {
    defaults[param.key] = param.default;
  }
  return defaults;
}

/**
 * Resolve current param values for a layer, filling in defaults for any missing keys.
 */
export function resolveParams(params, overrides = {}) {
  const resolved = {};
  for (const param of params) {
    resolved[param.key] = overrides[param.key] ?? param.default;
  }
  return resolved;
}
