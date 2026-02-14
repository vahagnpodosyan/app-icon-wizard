/** Scale a pixel value proportionally to baseFontSize (relative to 512px reference). */
const s = (baseFontSize, px) => Math.max(1, Math.round(baseFontSize * px / 512));

/** Convert hex + opacity (0–100) to rgba string. */
const hexToRgba = (hex, opacity) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${opacity / 100})`;
};

export const EFFECTS = [
  {
    key: 'shadow',
    name: 'Shadow',
    params: [
      { key: 'x', label: 'Offset X', type: 'slider', min: -20, max: 20, step: 1, default: 2 },
      { key: 'y', label: 'Offset Y', type: 'slider', min: -20, max: 20, step: 1, default: 2 },
      { key: 'blur', label: 'Blur', type: 'slider', min: 0, max: 40, step: 1, default: 0 },
      { key: 'color', label: 'Color', type: 'color', default: '#000000' },
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 50 },
    ],
    render(p, baseFontSize) {
      return {
        textShadow: `${s(baseFontSize, p.x)}px ${s(baseFontSize, p.y)}px ${s(baseFontSize, p.blur)}px ${hexToRgba(p.color, p.opacity)}`,
      };
    },
  },
  {
    key: 'outline',
    name: 'Outline',
    params: [
      { key: 'width', label: 'Width', type: 'slider', min: 0.5, max: 8, step: 0.5, default: 1 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
    ],
    render(p, baseFontSize) {
      return {
        webkitTextStroke: `${s(baseFontSize, p.width)}px ${p.color}`,
      };
    },
  },
  {
    key: 'glow',
    name: 'Glow',
    params: [
      { key: 'blur', label: 'Blur', type: 'slider', min: 2, max: 40, step: 1, default: 10 },
      { key: 'intensity', label: 'Intensity', type: 'slider', min: 1, max: 5, step: 1, default: 2 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 80 },
    ],
    render(p, baseFontSize) {
      const blur = s(baseFontSize, p.blur);
      const rgba = hexToRgba(p.color, p.opacity);
      const shadow = `0 0 ${blur}px ${rgba}`;
      // Stack multiple identical shadows for intensity
      return {
        textShadow: Array(p.intensity).fill(shadow).join(', '),
      };
    },
  },
  {
    key: 'gradient-fill',
    name: 'Gradient Fill',
    params: [
      { key: 'color1', label: 'Top Color', type: 'color', default: '#FFFFFF' },
      { key: 'color2', label: 'Bottom Color', type: 'color', default: '#AAAAAA' },
      { key: 'angle', label: 'Angle', type: 'slider', min: 0, max: 360, step: 5, default: 180 },
    ],
    render(p) {
      return {
        background: `linear-gradient(${p.angle}deg, ${p.color1}, ${p.color2})`,
        webkitBackgroundClip: 'text',
        webkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      };
    },
  },
  {
    key: 'opacity',
    name: 'Opacity',
    params: [
      { key: 'amount', label: 'Amount', type: 'slider', min: 0, max: 100, step: 1, default: 50 },
    ],
    render(p) {
      return {
        opacity: String(p.amount / 100),
      };
    },
  },
  {
    key: 'blur',
    name: 'Blur',
    params: [
      { key: 'amount', label: 'Amount', type: 'slider', min: 0, max: 10, step: 0.5, default: 1 },
    ],
    render(p, baseFontSize) {
      return {
        filter: `blur(${s(baseFontSize, p.amount)}px)`,
      };
    },
  },
  {
    key: 'blend-mode',
    name: 'Blend Mode',
    params: [
      {
        key: 'mode',
        label: 'Mode',
        type: 'select',
        default: 'difference',
        options: ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion'],
      },
    ],
    render(p) {
      return {
        mixBlendMode: p.mode,
      };
    },
  },
  {
    key: 'emboss',
    name: 'Emboss',
    params: [
      { key: 'depth', label: 'Depth', type: 'slider', min: 1, max: 6, step: 0.5, default: 2 },
      { key: 'highlightColor', label: 'Highlight', type: 'color', default: '#FFFFFF' },
      { key: 'shadowColor', label: 'Shadow', type: 'color', default: '#000000' },
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 60 },
    ],
    render(p, baseFontSize) {
      const d = s(baseFontSize, p.depth);
      const highlight = hexToRgba(p.highlightColor, p.opacity);
      const shadow = hexToRgba(p.shadowColor, p.opacity);
      return {
        textShadow: `${-d}px ${-d}px 0 ${highlight}, ${d}px ${d}px 0 ${shadow}`,
      };
    },
  },
  {
    key: 'transform',
    name: 'Transform',
    params: [
      { key: 'skewX', label: 'Skew X', type: 'slider', min: -30, max: 30, step: 1, default: 0 },
      { key: 'skewY', label: 'Skew Y', type: 'slider', min: -30, max: 30, step: 1, default: 0 },
      { key: 'rotate', label: 'Rotate', type: 'slider', min: -180, max: 180, step: 1, default: 0 },
    ],
    render(p) {
      const parts = [];
      if (p.skewX !== 0) parts.push(`skewX(${p.skewX}deg)`);
      if (p.skewY !== 0) parts.push(`skewY(${p.skewY}deg)`);
      if (p.rotate !== 0) parts.push(`rotate(${p.rotate}deg)`);
      if (parts.length === 0) return {};
      return {
        transform: parts.join(' '),
      };
    },
  },
];
