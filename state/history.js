import { getState, replaceState } from './state.js';

const MAX_HISTORY = 100;

let stack = [];
let index = -1;
let isProgrammaticChange = false;

/**
 * Initialize history with the current state.
 */
export function initHistory() {
  stack = [structuredClone(getState())];
  index = 0;
}

/**
 * Push a snapshot of the current state onto the history stack.
 * Call this after meaningful user actions (not during slider drags).
 */
export function pushHistory() {
  const snapshot = structuredClone(getState());

  // Truncate any redo entries beyond current index
  stack = stack.slice(0, index + 1);
  stack.push(snapshot);

  // Cap history size
  if (stack.length > MAX_HISTORY) {
    stack.shift();
  } else {
    index++;
  }
}

/**
 * Undo — restore the previous state.
 * Returns true if undo was performed, false if at the beginning.
 */
export function undo() {
  if (index <= 0) return false;
  index--;
  isProgrammaticChange = true;
  replaceState(structuredClone(stack[index]));
  isProgrammaticChange = false;
  return true;
}

/**
 * Redo — restore the next state.
 * Returns true if redo was performed, false if at the end.
 */
export function redo() {
  if (index >= stack.length - 1) return false;
  index++;
  isProgrammaticChange = true;
  replaceState(structuredClone(stack[index]));
  isProgrammaticChange = false;
  return true;
}

/**
 * Whether the current state change was triggered by undo/redo
 * (so listeners can skip pushing to history).
 */
export function isUndoRedoChange() {
  return isProgrammaticChange;
}

export function canUndo() {
  return index > 0;
}

export function canRedo() {
  return index < stack.length - 1;
}
