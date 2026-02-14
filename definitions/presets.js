export const PRESETS = [
  {
    key: 'mesh',
    name: 'Mesh',
    params: [
      { key: 'x1', label: 'Blob 1 X', type: 'slider', min: 0, max: 100, step: 1, default: 20 },
      { key: 'y1', label: 'Blob 1 Y', type: 'slider', min: 0, max: 100, step: 1, default: 80 },
      { key: 'x2', label: 'Blob 2 X', type: 'slider', min: 0, max: 100, step: 1, default: 80 },
      { key: 'y2', label: 'Blob 2 Y', type: 'slider', min: 0, max: 100, step: 1, default: 20 },
      { key: 'softness', label: 'Softness', type: 'slider', min: 30, max: 80, step: 1, default: 50 },
    ],
    render: (c1, c2, p) =>
      `radial-gradient(ellipse at ${p.x1}% ${p.y1}%, ${c2} 0%, transparent ${p.softness}%), ` +
      `radial-gradient(ellipse at ${p.x2}% ${p.y2}%, ${c1} 0%, transparent ${p.softness}%), ` +
      `linear-gradient(160deg, ${c1} 0%, ${c2} 100%)`,
  },
  {
    key: 'deep-mesh',
    name: 'Deep Mesh',
    params: [
      { key: 'x1', label: 'Blob 1 X', type: 'slider', min: 0, max: 100, step: 1, default: 20 },
      { key: 'y1', label: 'Blob 1 Y', type: 'slider', min: 0, max: 100, step: 1, default: 80 },
      { key: 'x2', label: 'Blob 2 X', type: 'slider', min: 0, max: 100, step: 1, default: 80 },
      { key: 'y2', label: 'Blob 2 Y', type: 'slider', min: 0, max: 100, step: 1, default: 20 },
      { key: 'x3', label: 'Blob 3 X', type: 'slider', min: 0, max: 100, step: 1, default: 50 },
      { key: 'y3', label: 'Blob 3 Y', type: 'slider', min: 0, max: 100, step: 1, default: 50 },
      { key: 'softness', label: 'Softness', type: 'slider', min: 30, max: 80, step: 1, default: 50 },
    ],
    render: (c1, c2, p) =>
      `radial-gradient(ellipse at ${p.x1}% ${p.y1}%, ${c2} 0%, transparent ${p.softness}%), ` +
      `radial-gradient(ellipse at ${p.x2}% ${p.y2}%, ${c1} 0%, transparent ${p.softness}%), ` +
      `radial-gradient(ellipse at ${p.x3}% ${p.y3}%, ${c2} 0%, transparent 60%), ` +
      c1,
  },
  {
    key: 'corner-bloom',
    name: 'Corner Bloom',
    params: [
      { key: 'cx', label: 'Corner X', type: 'slider', min: 0, max: 100, step: 1, default: 0 },
      { key: 'cy', label: 'Corner Y', type: 'slider', min: 0, max: 100, step: 1, default: 100 },
      { key: 'size', label: 'Bloom Size', type: 'slider', min: 30, max: 80, step: 1, default: 50 },
      { key: 'sx', label: 'Secondary X', type: 'slider', min: 0, max: 100, step: 1, default: 50 },
      { key: 'sy', label: 'Secondary Y', type: 'slider', min: 0, max: 100, step: 1, default: 40 },
    ],
    render: (c1, c2, p) =>
      `radial-gradient(ellipse at ${p.cx}% ${p.cy}%, ${c2} 0%, transparent ${p.size}%), ` +
      `radial-gradient(ellipse at ${100 - p.cx}% ${100 - p.cy}%, ${c1} 0%, transparent 60%), ` +
      `radial-gradient(ellipse at ${p.sx}% ${p.sy}%, ${c2} 0%, transparent 50%), ` +
      c1,
  },
  {
    key: 'spotlight',
    name: 'Spotlight',
    params: [
      { key: 'x', label: 'X Position', type: 'slider', min: 0, max: 100, step: 1, default: 35 },
      { key: 'y', label: 'Y Position', type: 'slider', min: 0, max: 100, step: 1, default: 45 },
      { key: 'spread', label: 'Spread', type: 'slider', min: 20, max: 100, step: 1, default: 70 },
    ],
    render: (c1, c2, p) =>
      `radial-gradient(circle at ${p.x}% ${p.y}%, ${c2} 0%, ${c1} ${p.spread}%)`,
  },
  {
    key: 'aurora',
    name: 'Aurora',
    params: [
      { key: 'x1', label: 'Glow 1 X', type: 'slider', min: 0, max: 100, step: 1, default: 10 },
      { key: 'y1', label: 'Glow 1 Y', type: 'slider', min: 0, max: 100, step: 1, default: 90 },
      { key: 'x2', label: 'Glow 2 X', type: 'slider', min: 0, max: 100, step: 1, default: 90 },
      { key: 'y2', label: 'Glow 2 Y', type: 'slider', min: 0, max: 100, step: 1, default: 10 },
      { key: 'intensity', label: 'Intensity', type: 'slider', min: 20, max: 60, step: 1, default: 40 },
    ],
    render: (c1, c2, p) =>
      `radial-gradient(ellipse at ${p.x1}% ${p.y1}%, ${c2} 0%, transparent ${p.intensity}%), ` +
      `radial-gradient(ellipse at ${p.x2}% ${p.y2}%, ${c2} 0%, transparent ${p.intensity - 5}%), ` +
      `radial-gradient(ellipse at 50% 50%, ${c1} 0%, transparent 80%), ` +
      c1,
  },
  {
    key: 'conic',
    name: 'Conic',
    params: [
      { key: 'angle', label: 'Angle', type: 'slider', min: 0, max: 360, step: 5, default: 200 },
      { key: 'x', label: 'Center X', type: 'slider', min: 0, max: 100, step: 1, default: 40 },
      { key: 'y', label: 'Center Y', type: 'slider', min: 0, max: 100, step: 1, default: 60 },
    ],
    render: (c1, c2, p) =>
      `conic-gradient(from ${p.angle}deg at ${p.x}% ${p.y}%, ${c2} 0deg, ${c1} 90deg, ${c2} 180deg, ${c1} 270deg, ${c2} 360deg)`,
  },
  {
    key: 'diagonal',
    name: 'Diagonal',
    params: [
      { key: 'angle', label: 'Angle', type: 'slider', min: 0, max: 360, step: 5, default: 135 },
    ],
    render: (c1, c2, p) =>
      `linear-gradient(${p.angle}deg, ${c1} 0%, ${c2} 100%)`,
  },
  {
    key: 'vertical',
    name: 'Vertical',
    params: [],
    render: (c1, c2) =>
      `linear-gradient(180deg, ${c1} 0%, ${c2} 100%)`,
  },
  {
    key: 'horizontal',
    name: 'Horizontal',
    params: [],
    render: (c1, c2) =>
      `linear-gradient(90deg, ${c1} 0%, ${c2} 100%)`,
  },
  {
    key: 'vignette',
    name: 'Vignette',
    params: [
      { key: 'x', label: 'Center X', type: 'slider', min: 0, max: 100, step: 1, default: 50 },
      { key: 'y', label: 'Center Y', type: 'slider', min: 0, max: 100, step: 1, default: 50 },
      { key: 'radius', label: 'Radius', type: 'slider', min: 20, max: 80, step: 1, default: 50 },
    ],
    render: (c1, c2, p) =>
      `radial-gradient(circle at ${p.x}% ${p.y}%, ${c2} 0%, ${c1} ${p.radius}%)`,
  },
  {
    key: 'dual-radial',
    name: 'Dual Radial',
    params: [
      { key: 'x1', label: 'Orb 1 X', type: 'slider', min: 0, max: 100, step: 1, default: 30 },
      { key: 'y1', label: 'Orb 1 Y', type: 'slider', min: 0, max: 100, step: 1, default: 70 },
      { key: 'x2', label: 'Orb 2 X', type: 'slider', min: 0, max: 100, step: 1, default: 70 },
      { key: 'y2', label: 'Orb 2 Y', type: 'slider', min: 0, max: 100, step: 1, default: 30 },
      { key: 'size', label: 'Size', type: 'slider', min: 20, max: 60, step: 1, default: 40 },
    ],
    render: (c1, c2, p) =>
      `radial-gradient(circle at ${p.x1}% ${p.y1}%, ${c2} 0%, transparent ${p.size}%), ` +
      `radial-gradient(circle at ${p.x2}% ${p.y2}%, ${c1} 0%, transparent ${p.size}%), ` +
      c1,
  },
  {
    key: 'conic-sweep',
    name: 'Conic Sweep',
    params: [
      { key: 'angle', label: 'Start Angle', type: 'slider', min: 0, max: 360, step: 5, default: 180 },
      { key: 'x', label: 'Center X', type: 'slider', min: 0, max: 100, step: 1, default: 50 },
      { key: 'y', label: 'Center Y', type: 'slider', min: 0, max: 100, step: 1, default: 50 },
    ],
    render: (c1, c2, p) =>
      `conic-gradient(from ${p.angle}deg at ${p.x}% ${p.y}%, ${c1}, ${c2}, ${c1})`,
  },
  {
    key: 'bottom-glow',
    name: 'Bottom Glow',
    params: [
      { key: 'y', label: 'Y Position', type: 'slider', min: 50, max: 100, step: 1, default: 100 },
      { key: 'spread', label: 'Spread', type: 'slider', min: 30, max: 100, step: 1, default: 70 },
    ],
    render: (c1, c2, p) =>
      `radial-gradient(ellipse at 50% ${p.y}%, ${c2} 0%, ${c1} ${p.spread}%)`,
  },
  {
    key: 'top-corner',
    name: 'Top Corner',
    params: [
      { key: 'x', label: 'Corner X', type: 'slider', min: 0, max: 100, step: 1, default: 0 },
      { key: 'y', label: 'Corner Y', type: 'slider', min: 0, max: 100, step: 1, default: 0 },
      { key: 'spread', label: 'Spread', type: 'slider', min: 30, max: 100, step: 1, default: 70 },
    ],
    render: (c1, c2, p) =>
      `radial-gradient(ellipse at ${p.x}% ${p.y}%, ${c2} 0%, ${c1} ${p.spread}%)`,
  },
  {
    key: 'split',
    name: 'Split',
    params: [
      { key: 'angle', label: 'Angle', type: 'slider', min: 0, max: 360, step: 5, default: 135 },
      { key: 'position', label: 'Split Position', type: 'slider', min: 20, max: 80, step: 1, default: 50 },
    ],
    render: (c1, c2, p) =>
      `linear-gradient(${p.angle}deg, ${c1} ${p.position}%, ${c2} ${p.position}%)`,
  },
  {
    key: 'three-stop',
    name: 'Three Stop',
    params: [
      { key: 'angle', label: 'Angle', type: 'slider', min: 0, max: 360, step: 5, default: 160 },
      { key: 'midpoint', label: 'Midpoint', type: 'slider', min: 20, max: 80, step: 1, default: 50 },
    ],
    render: (c1, c2, p) =>
      `linear-gradient(${p.angle}deg, ${c1} 0%, ${c2} ${p.midpoint}%, ${c1} 100%)`,
  },
  {
    key: 'flat',
    name: 'Flat',
    params: [],
    render: (c1) => c1,
  },
  {
    key: 'flat-2',
    name: 'Flat 2',
    params: [],
    render: (c1, c2) => c2,
  },
];
