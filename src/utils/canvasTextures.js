import * as THREE from 'three';

/**
 * Procedural High-DPI UI Canvas Renderer for Three.js stages, Case Study Drawer, and 2D fallbacks.
 * Renders window chrome, accent radial glow, architectural grid, and specialized UI panels
 * (Radar/Security Verification for SentinelAI/PhishGuard; KPI cards + throughput bars for others).
 */
export function drawProjectCardOnCanvas(canvas, project, width = 960, height = 600) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx || !project) return;

  const accent = project.accent || '#5B6BFF';

  // Dark Obsidian Backdrop
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0E0F16');
  bg.addColorStop(1, '#151828');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Soft Radial Accent Glow
  const rad = ctx.createRadialGradient(
    width * 0.78,
    height * 0.25,
    10,
    width * 0.78,
    height * 0.25,
    width * 0.55
  );
  rad.addColorStop(0, `${accent}50`);
  rad.addColorStop(1, 'transparent');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, width, height);

  // Subtle Grid
  ctx.strokeStyle = 'rgba(255,255,255,0.045)';
  ctx.lineWidth = 1;
  const step = Math.round(width / 20);
  for (let x = 0; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Window Chrome
  const chromeH = Math.round(height * 0.086);
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(0, 0, width, chromeH);

  ['#EF4444', '#F59E0B', '#10B981'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(30 + i * 20, chromeH / 2, 5.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  ctx.font = `600 ${Math.round(width * 0.0156)}px "JetBrains Mono", monospace`;
  ctx.fillText(`gautam.dev / ${project.id}`, 108, chromeH * 0.6);

  ctx.fillStyle = accent;
  ctx.textAlign = 'right';
  ctx.fillText(
    `${project.num || '01'} · ${(project.category || 'SYSTEM').toUpperCase()}`,
    width - 28,
    chromeH * 0.6
  );
  ctx.textAlign = 'left';

  // Title & Subtitle
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 ${Math.round(width * 0.05)}px "Space Grotesk", sans-serif`;
  ctx.fillText(project.title, 42, height * 0.223);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = `500 ${Math.round(width * 0.021)}px "Inter", sans-serif`;
  ctx.fillText(project.subtitle || '', 42, height * 0.28);

  // Modular UI Blocks
  if (project.uiStyle === 'sentinel' || project.uiStyle === 'phishguard') {
    const cx = width * 0.24;
    const cy = height * 0.625;
    [116, 82, 48].forEach((r, idx) => {
      const scaledR = r * (width / 960);
      ctx.strokeStyle = idx === 0 ? `${accent}66` : accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, scaledR, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.fillStyle = '#34D399';
    ctx.font = `700 ${Math.round(width * 0.0166)}px "JetBrains Mono", monospace`;
    ctx.fillText('VERIFICATION ACTIVE · 98.4%', width * 0.088, height * 0.876);

    const metrics = [
      'Frame Authenticity',
      'Payload Entropy',
      'Metadata Integrity',
      'Threat Confidence',
    ];
    metrics.forEach((m, i) => {
      const y = height * 0.44 + i * (height * 0.11);
      const pct = [0.92, 0.76, 0.88, 0.95][i];
      const barX = width * 0.448;
      const barW = width * 0.49;
      ctx.fillStyle = '#E4E4EC';
      ctx.font = `500 ${Math.round(width * 0.0166)}px "Inter", sans-serif`;
      ctx.fillText(m, barX, y);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(barX, y + 12, barW, 12);
      ctx.fillStyle = accent;
      ctx.fillRect(barX, y + 12, barW * pct, 12);
    });
  } else {
    const kpis = [
      { k: 'ARCHITECTURE', v: project.stack?.[0] || 'Full-Stack' },
      { k: 'CORE ENGINE', v: project.stack?.[1] || 'REST API' },
      { k: 'STATUS', v: 'PRODUCTION' },
    ];
    const cardW = width * 0.287;
    const cardGap = width * 0.021;
    const startX = width * 0.044;
    const kpiY = height * 0.35;
    const kpiH = height * 0.183;

    kpis.forEach((k, i) => {
      const x = startX + i * (cardW + cardGap);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(x, kpiY, cardW, kpiH);
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.strokeRect(x, kpiY, cardW, kpiH);
      ctx.fillStyle = '#A1A1AA';
      ctx.font = `600 ${Math.round(width * 0.0135)}px "JetBrains Mono", monospace`;
      ctx.fillText(k.k, x + 20, kpiY + 34);
      ctx.fillStyle = i === 2 ? '#34D399' : '#FFFFFF';
      ctx.font = `700 ${Math.round(width * 0.027)}px "Space Grotesk", sans-serif`;
      ctx.fillText(k.v, x + 20, kpiY + 82);
    });

    // Throughput Chart Container
    const chartY = height * 0.58;
    const chartW = width * 0.904;
    const chartH = height * 0.33;
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    ctx.fillRect(startX, chartY, chartW, chartH);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.strokeRect(startX, chartY, chartW, chartH);

    const heights = [62, 94, 122, 88, 138, 116, 148, 108, 132, 98, 140, 118];
    const barGap = (chartW - 60) / heights.length;
    heights.forEach((bh, i) => {
      const scaledH = bh * (height / 600);
      ctx.fillStyle = i % 2 === 0 ? accent : '#22D3EE';
      ctx.fillRect(
        startX + 30 + i * barGap,
        chartY + chartH - 26 - scaledH,
        Math.max(12, barGap * 0.56),
        scaledH
      );
    });
  }

  // Bottom accent strip
  ctx.fillStyle = accent;
  ctx.fillRect(0, height - 6, width, 6);
}

/**
 * Creates a Three.js CanvasTexture from a project object.
 */
export function createProjectTexture(project, onLoaded) {
  const canvas = document.createElement('canvas');
  drawProjectCardOnCanvas(canvas, project, 960, 600);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  if (project.screenshotUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        texture.needsUpdate = true;
        if (onLoaded) onLoaded(texture);
      }
    };
    img.src = project.screenshotUrl;
  }

  return texture;
}
