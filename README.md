# app-icon-wizard

Design, preview, and export app icons from your browser. Pick colors, gradients, textures, and text effects — then download production-ready PNGs for iOS, Android, and web.

## Features

- 18 gradient presets with configurable parameters
- 10 texture overlays (noise, dots, grid, halftone, etc.)
- 9 text effects (shadow, outline, glow, emboss, etc.)
- Live preview at multiple sizes with phone mockups
- Export icons at any size (1024, 512, 256) and splash screens
- Undo/redo with full history
- State saved in URL hash — shareable links
- Dark/light theme
- Google Fonts search with 200+ fonts

## Getting started

```
yarn install
yarn dev
```

Open `http://localhost:5173` in your browser.

## How export works

Icon and splash exports use Puppeteer to screenshot the design in a headless browser, producing pixel-perfect PNGs that match the preview exactly.

## License

MIT
