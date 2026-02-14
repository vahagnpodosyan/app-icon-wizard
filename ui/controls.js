import { pushHistory } from '../state/history.js';

/**
 * Render parameter controls for any ConfigurableLayer.
 * Returns a DOM element containing all controls for the given params.
 *
 * @param {Array} params   - Parameter definitions from a layer
 * @param {Object} values  - Current values { [key]: value }
 * @param {Function} onChange - Called with (key, newValue) on every input change
 */
export function renderParams(params, values, onChange) {
  const container = document.createElement('div');
  container.className = 'param-controls';

  for (const param of params) {
    const value = values[param.key] ?? param.default;
    const row = document.createElement('div');
    row.className = 'param-row';

    switch (param.type) {
      case 'slider':
        row.appendChild(createSlider(param, value, onChange));
        break;
      case 'color':
        row.appendChild(createColorPicker(param, value, onChange));
        break;
      case 'select':
        row.appendChild(createSelect(param, value, onChange));
        break;
      case 'toggle':
        row.appendChild(createToggle(param, value, onChange));
        break;
    }

    container.appendChild(row);
  }

  return container;
}

function createSlider(param, value, onChange) {
  const wrapper = document.createElement('label');
  wrapper.className = 'control-slider';

  const labelText = document.createElement('span');
  labelText.className = 'control-label';
  labelText.textContent = param.label;

  const valueText = document.createElement('span');
  valueText.className = 'control-value';
  valueText.textContent = value;

  const input = document.createElement('input');
  input.type = 'range';
  input.min = param.min;
  input.max = param.max;
  input.step = param.step ?? 1;
  input.value = value;

  // Live preview on input, history commit on pointerup
  input.addEventListener('input', () => {
    const numValue = parseFloat(input.value);
    valueText.textContent = numValue;
    onChange(param.key, numValue);
  });
  input.addEventListener('pointerup', () => pushHistory());

  // Double-click resets to default
  input.addEventListener('dblclick', () => {
    input.value = param.default;
    valueText.textContent = param.default;
    onChange(param.key, param.default);
    pushHistory();
  });

  const header = document.createElement('div');
  header.className = 'control-header';
  header.appendChild(labelText);
  header.appendChild(valueText);

  wrapper.appendChild(header);
  wrapper.appendChild(input);
  return wrapper;
}

function createColorPicker(param, value, onChange) {
  const wrapper = document.createElement('div');
  wrapper.className = 'control-color';

  const label = document.createElement('span');
  label.className = 'control-label';
  label.textContent = param.label;

  const picker = document.createElement('input');
  picker.type = 'color';
  picker.value = value;

  const hex = document.createElement('input');
  hex.type = 'text';
  hex.className = 'hex-input';
  hex.value = value;
  hex.maxLength = 7;

  // Sync picker → hex
  picker.addEventListener('input', () => {
    hex.value = picker.value;
    onChange(param.key, picker.value);
  });
  picker.addEventListener('change', () => pushHistory());

  // Sync hex → picker
  hex.addEventListener('input', () => {
    const v = hex.value;
    if (/^#[0-9a-fA-F]{6}$/.test(v)) {
      picker.value = v;
      onChange(param.key, v);
    }
  });
  hex.addEventListener('change', () => pushHistory());

  wrapper.appendChild(label);
  wrapper.appendChild(picker);
  wrapper.appendChild(hex);
  return wrapper;
}

function createSelect(param, value, onChange) {
  const wrapper = document.createElement('div');
  wrapper.className = 'control-select';

  const label = document.createElement('span');
  label.className = 'control-label';
  label.textContent = param.label;

  const select = document.createElement('select');
  for (const option of param.options) {
    const opt = document.createElement('option');
    opt.value = option;
    opt.textContent = option;
    if (option === value) opt.selected = true;
    select.appendChild(opt);
  }

  select.addEventListener('change', () => {
    onChange(param.key, select.value);
    pushHistory();
  });

  wrapper.appendChild(label);
  wrapper.appendChild(select);
  return wrapper;
}

function createToggle(param, value, onChange) {
  const wrapper = document.createElement('label');
  wrapper.className = 'control-toggle';

  const input = document.createElement('input');
  input.type = 'checkbox';
  input.checked = !!value;

  const label = document.createElement('span');
  label.textContent = param.label;

  input.addEventListener('change', () => {
    onChange(param.key, input.checked);
    pushHistory();
  });

  wrapper.appendChild(input);
  wrapper.appendChild(label);
  return wrapper;
}

/**
 * Create a paired color input (picker + hex) for top-level colors (not from params).
 */
export function createColorInput(label, value, onChange) {
  const wrapper = document.createElement('div');
  wrapper.className = 'control-color';

  const labelEl = document.createElement('span');
  labelEl.className = 'control-label';
  labelEl.textContent = label;

  const picker = document.createElement('input');
  picker.type = 'color';
  picker.value = value;

  const hex = document.createElement('input');
  hex.type = 'text';
  hex.className = 'hex-input';
  hex.value = value;
  hex.maxLength = 7;

  picker.addEventListener('input', () => {
    hex.value = picker.value;
    onChange(picker.value);
  });
  picker.addEventListener('change', () => pushHistory());

  hex.addEventListener('input', () => {
    const v = hex.value;
    if (/^#[0-9a-fA-F]{6}$/.test(v)) {
      picker.value = v;
      onChange(v);
    }
  });
  hex.addEventListener('change', () => pushHistory());

  wrapper.appendChild(labelEl);
  wrapper.appendChild(picker);
  wrapper.appendChild(hex);
  return wrapper;
}

/**
 * Create a slider for top-level numeric values (not from params).
 */
export function createSliderInput(label, value, { min, max, step = 1, default: defaultValue }, onChange) {
  const resetValue = defaultValue ?? value;

  const wrapper = document.createElement('label');
  wrapper.className = 'control-slider';

  const labelText = document.createElement('span');
  labelText.className = 'control-label';
  labelText.textContent = label;

  const valueText = document.createElement('span');
  valueText.className = 'control-value';
  valueText.textContent = value;

  const input = document.createElement('input');
  input.type = 'range';
  input.min = min;
  input.max = max;
  input.step = step;
  input.value = value;

  input.addEventListener('input', () => {
    const numValue = parseFloat(input.value);
    valueText.textContent = numValue;
    onChange(numValue);
  });
  input.addEventListener('pointerup', () => pushHistory());

  // Double-click resets to default
  input.addEventListener('dblclick', () => {
    input.value = resetValue;
    valueText.textContent = resetValue;
    onChange(resetValue);
    pushHistory();
  });

  const header = document.createElement('div');
  header.className = 'control-header';
  header.appendChild(labelText);
  header.appendChild(valueText);

  wrapper.appendChild(header);
  wrapper.appendChild(input);
  return wrapper;
}
