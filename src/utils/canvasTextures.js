import * as THREE from 'three';

/**
 * Generates a high-DPI HTML5 Canvas editorial project texture for Three.js stages.
 * Also supports drawing directly onto an arbitrary 2D fallback canvas if WebGL context is lost.
 */
export function drawProjectCardOnCanvas(canvas, project, width = 1024, height = 640) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const accent = project.accent || '#6366F1';
  const secondary = project.secondaryAccent || '#10B981';

  // Deep obsidian editorial background
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#0B0B0E');
  grad.addColorStop(0.55, '#12131B');
  grad.addColorStop(1, '#09090D');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Ambient glow orb
  const glow = ctx.createRadialGradient(
    width * 0.78,
    height * 0.25,
    10,
    width * 0.78,
    height * 0.25,
    width * 0.55
  );
  glow.addColorStop(0, `${accent}44`);
  glow.addColorStop(0.5, `${secondary}18`);
  glow.addColorStop(1, 'rgba(11,11,14,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(247, 247, 245, 0.055)';
  ctx.lineWidth = 1;
  const step = Math.round(width / 16);
  for (let x = step; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = step; y < height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Outer editorial border
  const pad = Math.round(width * 0.045);
  ctx.strokeStyle = 'rgba(247, 247, 245, 0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  // Top metadata bar
  ctx.fillStyle = accent;
  ctx.fillRect(pad + 24, pad + 26, 10, 10);

  ctx.fillStyle = 'rgba(247, 247, 245, 0.78)';
  ctx.font = `600 ${Math.round(width * 0.017)}px "JetBrains Mono", monospace`;
  ctx.fillText(
    `${project.index || '01'} // ${(project.category || 'SYSTEM').toUpperCase()}`,
    pad + 46,
    pad + 35
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(247, 247, 245, 0.52)';
  ctx.fillText(project.year || '2026', width - pad - 24, pad + 35);
  ctx.textAlign = 'left';

  // Abstract system schematic bars in top-right
  const nodeStartX = width * 0.56;
  const nodeY = pad + 88;
  const arch = (project.architecture || []).slice(0, 4);
  arch.forEach((node, idx) => {
    const ny = nodeY + idx * (height * 0.092);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fillRect(nodeStartX, ny, width - pad - 24 - nodeStartX, height * 0.068);
    ctx.strokeStyle = idx === 0 ? accent : 'rgba(247,247,245,0.12)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(nodeStartX, ny, width - pad - 24 - nodeStartX, height * 0.068);

    ctx.fillStyle = accent;
    ctx.font = `600 ${Math.round(width * 0.014)}px "JetBrains Mono", monospace`;
    ctx.fillText(node.step, nodeStartX + 14, ny + height * 0.042);

    ctx.fillStyle = '#F7F7F5';
    ctx.font = `600 ${Math.round(width * 0.016)}px "Inter", sans-serif`;
    ctx.fillText(node.label, nodeStartX + 46, ny + height * 0.042);
  });

  // Hero Project Title (left column)
  ctx.fillStyle = '#F7F7F5';
  const titleSize = Math.round(width * 0.058);
  ctx.font = `700 ${titleSize}px "Space Grotesk", sans-serif`;
  const words = (project.title || 'Project').split(' ');
  let line = '';
  let ty = height * 0.42;
  const maxLeftWidth = width * 0.46;

  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxLeftWidth && line) {
      ctx.fillText(line, pad + 24, ty);
      line = word;
      ty += titleSize * 1.08;
    } else {
      line = test;
    }
  });
  if (line) {
    ctx.fillText(line, pad + 24, ty);
  }

  // Subtitle
  ctx.fillStyle = 'rgba(247, 247, 245, 0.72)';
  ctx.font = `400 ${Math.round(width * 0.02)}px "Inter", sans-serif`;
  ctx.fillText(project.subtitle || '', pad + 24, ty + titleSize * 0.65);

  // Bottom stack pills
  const stack = (project.stack || []).slice(0, 5);
  let px = pad + 24;
  const py = height - pad - 54;
  ctx.font = `500 ${Math.round(width * 0.014)}px "JetBrains Mono", monospace`;

  stack.forEach((tech) => {
    const label = tech.toUpperCase();
    const tw = ctx.measureText(label).width + 22;
    if (px + tw > width - pad - 24) return;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(px, py, tw, 30);
    ctx.strokeStyle = 'rgba(247, 247, 245, 0.18)';
    ctx.lineWidth = 1;
    ctx.strokeRect(px, py, tw, 30);

    ctx.fillStyle = '#F7F7F5';
    ctx.fillText(label, px + 11, py + 19);
    px += tw + 10;
  });

  // Accent corner marker
  ctx.fillStyle = secondary;
  ctx.fillRect(pad, height - pad - 4, 84, 4);
}

/**
 * Creates a Three.js CanvasTexture from a project object.
 * If project.screenshotUrl is set, asynchronously swaps texture once loaded.
 */
export function createProjectTexture(project, onLoaded) {
  const canvas = document.createElement('canvas');
  drawProjectCardOnCanvas(canvas, project, 1024, 640);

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
