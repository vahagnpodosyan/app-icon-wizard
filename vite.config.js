import puppeteer from 'puppeteer';

let browser = null;

async function getBrowser() {
  if (!browser || !browser.connected) {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
  }
  return browser;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export default {
  server: {
    port: 5173,
  },
  plugins: [
    {
      name: 'puppeteer-capture',
      configureServer(server) {
        server.middlewares.use('/api/capture', async (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.end('Method not allowed');
            return;
          }

          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const body = JSON.parse(Buffer.concat(chunks).toString());
          const { type, size, width, height, hash } = body;
          const port = server.config.server.port;

          let page;
          try {
            const b = await getBrowser();
            page = await b.newPage();

            if (type === 'splash') {
              await captureSplash(page, port, hash, width, height, res);
            } else {
              await captureIcon(page, port, hash, size, res);
            }
          } catch (err) {
            console.error('Capture error:', err);
            if (!res.headersSent) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err.message }));
            }
          } finally {
            if (page) await page.close();
          }
        });
      },
    },
  ],
};

async function captureIcon(page, port, hash, targetSize, res) {
  // Viewport must be wide enough to avoid responsive breakpoints shrinking the icon
  await page.setViewport({ width: 1200, height: 800, deviceScaleFactor: 2 });
  await page.goto(`http://localhost:${port}/#${hash}`, {
    waitUntil: 'networkidle0',
    timeout: 15000,
  });
  await page.evaluate(() => document.fonts.ready);
  await sleep(300);

  // Remove border-radius so we get a clean square screenshot
  await page.evaluate(() => {
    const icon = document.querySelector('.icon[data-size="512"]');
    icon.style.borderRadius = '0';
  });

  const iconEl = await page.$('.icon[data-size="512"]');
  if (!iconEl) throw new Error('No 512px icon found');

  // Screenshot the square icon (1024px raw at 2x DPR)
  const rawPng = await iconEl.screenshot({ type: 'png' });

  // Scale to target size if needed
  if (targetSize === 1024) {
    // Already 1024px from 2x DPR, send directly
    res.setHeader('Content-Type', 'image/png');
    res.end(rawPng);
    return;
  }

  // Scale via in-page Canvas
  const resultBase64 = await page.evaluate(
    async (pngBase64, targetSize) => {
      const img = new Image();
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = 'data:image/png;base64,' + pngBase64;
      });

      const canvas = document.createElement('canvas');
      canvas.width = targetSize;
      canvas.height = targetSize;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, targetSize, targetSize);
      return canvas.toDataURL('image/png').split(',')[1];
    },
    rawPng.toString('base64'),
    targetSize,
  );

  res.setHeader('Content-Type', 'image/png');
  res.end(Buffer.from(resultBase64, 'base64'));
}

async function captureSplash(page, port, hash, width, height, res) {
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(`http://localhost:${port}/?export=splash#${hash}`, {
    waitUntil: 'networkidle0',
    timeout: 15000,
  });
  await page.evaluate(() => document.fonts.ready);
  await sleep(300);

  const splashEl = await page.$('#export-splash');
  if (!splashEl) throw new Error('No export-splash element found');

  const png = await splashEl.screenshot({ type: 'png' });
  res.setHeader('Content-Type', 'image/png');
  res.end(png);
}
