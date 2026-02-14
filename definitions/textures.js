export const TEXTURES = [
  {
    key: 'dots',
    name: 'Dots',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 15 },
      { key: 'scale', label: 'Scale', type: 'slider', min: 50, max: 200, step: 5, default: 100 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
    ],
    render(p) {
      const size = 20 * (p.scale / 100);
      const r = size * 0.12;
      return {
        backgroundImage: `radial-gradient(circle, ${p.color} ${r}px, transparent ${r}px)`,
        backgroundSize: `${size}px ${size}px`,
        opacity: p.opacity / 100,
      };
    },
  },
  {
    key: 'grid',
    name: 'Grid',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 10 },
      { key: 'scale', label: 'Scale', type: 'slider', min: 50, max: 200, step: 5, default: 100 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
      { key: 'thickness', label: 'Thickness', type: 'slider', min: 1, max: 4, step: 0.5, default: 1 },
    ],
    render(p) {
      const size = 24 * (p.scale / 100);
      const t = p.thickness;
      return {
        backgroundImage:
          `linear-gradient(${p.color} ${t}px, transparent ${t}px), ` +
          `linear-gradient(90deg, ${p.color} ${t}px, transparent ${t}px)`,
        backgroundSize: `${size}px ${size}px`,
        opacity: p.opacity / 100,
      };
    },
  },
  {
    key: 'diagonal-lines',
    name: 'Diagonal Lines',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 12 },
      { key: 'scale', label: 'Scale', type: 'slider', min: 50, max: 200, step: 5, default: 100 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
      { key: 'angle', label: 'Angle', type: 'slider', min: 0, max: 180, step: 5, default: 45 },
    ],
    render(p) {
      const size = 16 * (p.scale / 100);
      return {
        backgroundImage:
          `repeating-linear-gradient(${p.angle}deg, transparent, transparent ${size - 1}px, ${p.color} ${size - 1}px, ${p.color} ${size}px)`,
        backgroundSize: `${size}px ${size}px`,
        opacity: p.opacity / 100,
      };
    },
  },
  {
    key: 'cross-hatch',
    name: 'Cross Hatch',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 10 },
      { key: 'scale', label: 'Scale', type: 'slider', min: 50, max: 200, step: 5, default: 100 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
    ],
    render(p) {
      const size = 16 * (p.scale / 100);
      return {
        backgroundImage:
          `repeating-linear-gradient(45deg, transparent, transparent ${size - 1}px, ${p.color} ${size - 1}px, ${p.color} ${size}px), ` +
          `repeating-linear-gradient(-45deg, transparent, transparent ${size - 1}px, ${p.color} ${size - 1}px, ${p.color} ${size}px)`,
        backgroundSize: `${size}px ${size}px`,
        opacity: p.opacity / 100,
      };
    },
  },
  {
    key: 'concentric',
    name: 'Concentric',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 10 },
      { key: 'scale', label: 'Scale', type: 'slider', min: 50, max: 200, step: 5, default: 100 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
    ],
    render(p) {
      const size = 40 * (p.scale / 100);
      const r1 = size * 0.3;
      const r2 = size * 0.32;
      return {
        backgroundImage:
          `radial-gradient(circle, transparent ${r1}px, ${p.color} ${r1}px, ${p.color} ${r2}px, transparent ${r2}px)`,
        backgroundSize: `${size}px ${size}px`,
        opacity: p.opacity / 100,
      };
    },
  },
  {
    key: 'noise',
    name: 'Noise',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 20 },
      { key: 'frequency', label: 'Frequency', type: 'slider', min: 30, max: 100, step: 5, default: 65 },
    ],
    render(p) {
      const freq = (p.frequency / 100).toFixed(2);
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
      const encoded = btoa(svg);
      return {
        backgroundImage: `url("data:image/svg+xml;base64,${encoded}")`,
        backgroundSize: '200px 200px',
        opacity: p.opacity / 100,
      };
    },
  },
  {
    key: 'topographic',
    name: 'Topographic',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 12 },
      { key: 'scale', label: 'Scale', type: 'slider', min: 50, max: 200, step: 5, default: 100 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
    ],
    render(p) {
      const size = 60 * (p.scale / 100);
      const r1 = size * 0.2;
      const r2 = r1 + 1;
      const r3 = size * 0.4;
      const r4 = r3 + 1;
      return {
        backgroundImage:
          `radial-gradient(ellipse at 30% 50%, transparent ${r1}px, ${p.color} ${r1}px, ${p.color} ${r2}px, transparent ${r2}px), ` +
          `radial-gradient(ellipse at 70% 50%, transparent ${r3}px, ${p.color} ${r3}px, ${p.color} ${r4}px, transparent ${r4}px)`,
        backgroundSize: `${size}px ${size}px`,
        opacity: p.opacity / 100,
      };
    },
  },
  {
    key: 'hexagons',
    name: 'Hexagons',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 10 },
      { key: 'scale', label: 'Scale', type: 'slider', min: 50, max: 200, step: 5, default: 100 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
    ],
    render(p) {
      const size = 30 * (p.scale / 100);
      const h = size * 0.866;
      return {
        backgroundImage:
          `linear-gradient(30deg, ${p.color} 12%, transparent 12.5%, transparent 87%, ${p.color} 87.5%, ${p.color}), ` +
          `linear-gradient(150deg, ${p.color} 12%, transparent 12.5%, transparent 87%, ${p.color} 87.5%, ${p.color}), ` +
          `linear-gradient(30deg, ${p.color} 12%, transparent 12.5%, transparent 87%, ${p.color} 87.5%, ${p.color}), ` +
          `linear-gradient(150deg, ${p.color} 12%, transparent 12.5%, transparent 87%, ${p.color} 87.5%, ${p.color}), ` +
          `linear-gradient(60deg, rgba(255,255,255,0.3) 25%, transparent 25.5%, transparent 75%, rgba(255,255,255,0.3) 75%, rgba(255,255,255,0.3)), ` +
          `linear-gradient(60deg, rgba(255,255,255,0.3) 25%, transparent 25.5%, transparent 75%, rgba(255,255,255,0.3) 75%, rgba(255,255,255,0.3))`,
        backgroundSize: `${size}px ${h}px`,
        backgroundPosition: `0 0, 0 0, ${size / 2}px ${h / 2}px, ${size / 2}px ${h / 2}px, 0 0, ${size / 2}px ${h / 2}px`,
        opacity: p.opacity / 100,
      };
    },
  },
  {
    key: 'waves',
    name: 'Waves',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 12 },
      { key: 'scale', label: 'Scale', type: 'slider', min: 50, max: 200, step: 5, default: 100 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
    ],
    render(p) {
      const size = 40 * (p.scale / 100);
      const h = size / 2;
      return {
        backgroundImage:
          `radial-gradient(circle at 0% 50%, transparent 35%, ${p.color} 36%, ${p.color} 38%, transparent 39%), ` +
          `radial-gradient(circle at 100% 50%, transparent 35%, ${p.color} 36%, ${p.color} 38%, transparent 39%)`,
        backgroundSize: `${size}px ${h}px`,
        opacity: p.opacity / 100,
      };
    },
  },
  {
    key: 'argyle',
    name: 'Argyle',
    params: [
      { key: 'opacity', label: 'Opacity', type: 'slider', min: 0, max: 100, step: 1, default: 10 },
      { key: 'scale', label: 'Scale', type: 'slider', min: 50, max: 200, step: 5, default: 100 },
      { key: 'color', label: 'Color', type: 'color', default: '#FFFFFF' },
    ],
    render(p) {
      const size = 40 * (p.scale / 100);
      return {
        backgroundImage:
          `repeating-linear-gradient(120deg, transparent, transparent ${size}px, ${p.color} ${size}px, ${p.color} ${size + 1}px), ` +
          `repeating-linear-gradient(60deg, transparent, transparent ${size}px, ${p.color} ${size}px, ${p.color} ${size + 1}px)`,
        backgroundSize: `${size * 2}px ${size * 1.73}px`,
        opacity: p.opacity / 100,
      };
    },
  },
];
