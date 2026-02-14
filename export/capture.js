import { getState } from '../state/state.js';

/**
 * Export targets — all square, no masking (app stores apply their own).
 */
export const EXPORT_TARGETS = [
  { key: 'ios-1024', label: 'iOS 1024', size: 1024 },
  { key: 'android-512', label: 'Android 512', size: 512 },
  { key: 'web-512', label: 'Web 512', size: 512 },
  { key: 'favicon-256', label: 'Favicon 256', size: 256 },
];

export const SPLASH_TARGETS = [
  { key: 'splash-portrait', label: 'Portrait', width: 1284, height: 2778 },
  { key: 'splash-landscape', label: 'Landscape', width: 1920, height: 1080 },
];

function getStateHash() {
  return location.hash.slice(1);
}

async function captureIcon(size) {
  const response = await fetch('/api/capture', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'icon', size, hash: getStateHash() }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(err.error || `Capture failed: ${response.status}`);
  }

  return response.blob();
}

async function captureSplash(width, height) {
  const response = await fetch('/api/capture', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'splash', width, height, hash: getStateHash() }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(err.error || `Capture failed: ${response.status}`);
  }

  return response.blob();
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
}

export function getFilenamePrefix() {
  const state = getState();
  return state.text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || 'icon';
}

export async function downloadIcon(target) {
  const prefix = getFilenamePrefix();
  const blob = await captureIcon(target.size);
  downloadBlob(blob, `${prefix}-${target.key}.png`);
}

export async function downloadSplash(target) {
  const prefix = getFilenamePrefix();
  const blob = await captureSplash(target.width, target.height);
  downloadBlob(blob, `${prefix}-${target.key}.png`);
}
