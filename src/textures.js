import * as THREE from 'three';
import { GROUP_COLORS } from './data.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, aniso = 8) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  const shown = lines.slice(0, maxLines);
  const totalH = (shown.length - 1) * lineHeight;
  shown.forEach((line, i) => {
    ctx.fillText(line, x, y - totalH / 2 + i * lineHeight);
  });
}

export function createTileTexture(tile) {
  const isCorner = tile.id % 10 === 0;
  const W = isCorner ? 384 : 256;
  const H = 384;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  // Subtle parchment/stone card background
  if (tile.type === 'station') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#16132b');
    grad.addColorStop(1, '#2a1f4d');
    ctx.fillStyle = grad;
  } else if (tile.type === 'festivity') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#fff7ed');
    grad.addColorStop(1, '#fed7aa');
    ctx.fillStyle = grad;
  } else if (tile.type === 'go') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#dcfce7');
    grad.addColorStop(1, '#bbf7d0');
    ctx.fillStyle = grad;
  } else if (tile.type === 'jail') {
    ctx.fillStyle = '#e5e7eb';
  } else if (tile.type === 'parking') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#ecfccb');
    grad.addColorStop(1, '#fef08a');
    ctx.fillStyle = grad;
  } else if (tile.type === 'gojail') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#fee2e2');
    grad.addColorStop(1, '#fecaca');
    ctx.fillStyle = grad;
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#f4f8ef');
    grad.addColorStop(1, '#e6efe0');
    ctx.fillStyle = grad;
  }
  ctx.fillRect(0, 0, W, H);

  // Subtle paper noise speckles
  ctx.fillStyle = 'rgba(0,0,0,0.025)';
  for (let i = 0; i < 160; i++) {
    ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
  }

  // Crisp outer ink frame
  ctx.strokeStyle = '#1b2b21';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, W - 8, H - 8);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (tile.type === 'property') {
    const grp = GROUP_COLORS[tile.group];
    // Color header band at top (facing inner board)
    ctx.fillStyle = grp.bg;
    ctx.fillRect(8, 8, W - 16, 86);
    ctx.strokeStyle = '#1b2b21';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(8, 94);
    ctx.lineTo(W - 8, 94);
    ctx.stroke();

    // Subtle sheen on color band
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(8, 8, W - 16, 28);

    // Street Name
    ctx.fillStyle = '#122017';
    ctx.font = '800 30px system-ui, -apple-system, sans-serif';
    wrapText(ctx, tile.name.toUpperCase(), W / 2, 198, W - 28, 34, 3);

    // Divider line
    ctx.strokeStyle = 'rgba(27,43,33,0.18)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(42, 290);
    ctx.lineTo(W - 42, 290);
    ctx.stroke();

    // Price
    ctx.fillStyle = '#163020';
    ctx.font = '900 38px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${tile.price}€`, W / 2, 336);
  } else if (tile.type === 'station') {
    // VIP Neon Trim
    const accent = tile.id === 5 ? '#f59e0b' : tile.id === 15 ? '#22d3ee' : '#c084fc';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 8;
    ctx.strokeRect(14, 14, W - 28, H - 28);

    ctx.fillStyle = accent;
    ctx.font = '800 20px system-ui, sans-serif';
    ctx.fillText(tile.sub.toUpperCase(), W / 2, 54);

    ctx.font = '68px serif';
    ctx.fillText(tile.icon, W / 2, 142);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 34px system-ui, sans-serif';
    wrapText(ctx, tile.name, W / 2, 240, W - 32, 38, 2);

    ctx.fillStyle = '#fde047';
    ctx.font = '900 38px system-ui, sans-serif';
    ctx.fillText(`${tile.price}€`, W / 2, 332);
  } else if (tile.type === 'jail') {
    // Detention wing box (inner top-right)
    ctx.fillStyle = '#ffedd5';
    ctx.fillRect(W * 0.26, 8, W * 0.74 - 8, H * 0.72);
    // Bars
    ctx.fillStyle = '#c2410c';
    for (let x = W * 0.30; x < W - 16; x += 26) {
      ctx.fillRect(x, 8, 7, H * 0.72);
    }
    ctx.strokeStyle = '#1b2b21';
    ctx.lineWidth = 7;
    ctx.strokeRect(W * 0.26, 8, W * 0.74 - 8, H * 0.72);

    // Sign plaque
    ctx.fillStyle = 'rgba(255,247,237,0.95)';
    ctx.fillRect(W * 0.31, H * 0.20, W * 0.62, 128);
    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 5;
    ctx.strokeRect(W * 0.31, H * 0.20, W * 0.62, 128);

    ctx.fillStyle = '#7c2d12';
    ctx.font = '900 28px system-ui, sans-serif';
    ctx.fillText('IES GONZALO', W * 0.62, H * 0.29);
    ctx.fillText('NAZARENO', W * 0.62, H * 0.38);
    ctx.fillStyle = '#b91c1c';
    ctx.font = '800 20px system-ui, sans-serif';
    ctx.fillText('CÁRCEL / JEFATURA', W * 0.62, H * 0.47);

    // Visiting strip
    ctx.fillStyle = '#334155';
    ctx.font = '900 24px system-ui, sans-serif';
    ctx.fillText('SOLO DE VISITA', W * 0.54, H * 0.87);
  } else if (tile.type === 'go') {
    ctx.fillStyle = '#14532d';
    ctx.font = '900 48px system-ui, sans-serif';
    ctx.fillText('SALIDA', W / 2, 118);
    ctx.fillStyle = '#166534';
    ctx.font = '700 24px system-ui, sans-serif';
    ctx.fillText('Pza. Constitución', W / 2, 174);
    ctx.fillStyle = '#dc2626';
    ctx.font = '900 44px system-ui, sans-serif';
    ctx.fillText('COBRA 200€', W / 2, 245);
    ctx.font = '900 54px system-ui, sans-serif';
    ctx.fillText('←', W / 2, 322);
  } else if (tile.type === 'parking') {
    ctx.fillStyle = '#365314';
    ctx.font = '74px serif';
    ctx.fillText('🌳', W / 2, 110);
    ctx.font = '900 36px system-ui, sans-serif';
    ctx.fillText('LA ALQUERÍA', W / 2, 215);
    ctx.fillStyle = '#4d7c0f';
    ctx.font = '800 26px system-ui, sans-serif';
    ctx.fillText('PARKING GRATIS', W / 2, 278);
  } else if (tile.type === 'gojail') {
    ctx.font = '74px serif';
    ctx.fillText('🚨', W / 2, 98);
    ctx.fillStyle = '#991b1b';
    ctx.font = '900 32px system-ui, sans-serif';
    wrapText(ctx, '¡AL GONZALO NAZARENO!', W / 2, 216, W - 38, 38, 3);
    ctx.fillStyle = '#b91c1c';
    ctx.font = '800 22px system-ui, sans-serif';
    ctx.fillText('SIN COBRAR 200€', W / 2, 326);
  } else {
    // Tax, Chance, Chest, Utility, Festivity
    ctx.font = '76px serif';
    ctx.fillText(tile.icon || '📍', W / 2, 108);

    ctx.fillStyle = tile.type === 'festivity' ? '#7c2d12' : '#14261c';
    ctx.font = '900 30px system-ui, sans-serif';
    wrapText(ctx, tile.name.toUpperCase(), W / 2, 224, W - 26, 35, 3);

    const footer = tile.type === 'tax' ? `PAGA ${tile.amount}€`
      : tile.type === 'utility' ? `${tile.price}€`
      : tile.type === 'festivity' ? `+${tile.bonus}€`
      : tile.type === 'chance' ? 'ROBA CARTA' : 'COMUNIDAD';
    ctx.fillStyle = tile.type === 'tax' ? '#b91c1c' : tile.type === 'festivity' ? '#c2410c' : '#1e3a29';
    ctx.font = '900 30px system-ui, sans-serif';
    ctx.fillText(footer, W / 2, 330);
  }

  return finalizeTexture(c, 8);
}

export function createCenterBoardTexture() {
  const S = 1024;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');

  // Rich Andalusian courtyard / parchment marble base
  const grad = ctx.createRadialGradient(S / 2, S / 2, 60, S / 2, S / 2, S * 0.72);
  grad.addColorStop(0, '#eef5e7');
  grad.addColorStop(0.65, '#d7e7ce');
  grad.addColorStop(1, '#bdd6b4');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, S, S);

  // Subtle Andalusian geometric border frame
  ctx.strokeStyle = '#2d4f39';
  ctx.lineWidth = 10;
  ctx.strokeRect(26, 26, S - 52, S - 52);
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, S - 84, S - 84);

  // Subtle tiled mosaic pattern in corners
  ctx.strokeStyle = 'rgba(45, 79, 57, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 60; i < S - 60; i += 48) {
    ctx.beginPath();
    ctx.moveTo(i, 60);
    ctx.lineTo(i, S - 60);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(60, i);
    ctx.lineTo(S - 60, i);
    ctx.stroke();
  }

  // Velvet Dice Arena Circle in the middle
  ctx.save();
  ctx.beginPath();
  ctx.arc(S / 2, S / 2 + 24, 210, 0, Math.PI * 2);
  const arenaGrad = ctx.createRadialGradient(S / 2, S / 2 + 24, 20, S / 2, S / 2 + 24, 210);
  arenaGrad.addColorStop(0, '#1e4d36');
  arenaGrad.addColorStop(1, '#123324');
  ctx.fillStyle = arenaGrad;
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#d97706';
  ctx.stroke();
  ctx.restore();

  // Classic diagonal-feel red banner at top-center of plaza
  ctx.save();
  ctx.translate(S / 2, 206);
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(-310, -56, 620, 112);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(-302, -48, 604, 96);
  ctx.strokeStyle = '#fef3c7';
  ctx.lineWidth = 6;
  ctx.strokeRect(-294, -40, 588, 80);

  ctx.fillStyle = '#fffbeb';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 58px system-ui, -apple-system, sans-serif';
  ctx.fillText('DOS HERMANAS', 0, 2);
  ctx.restore();

  ctx.fillStyle = '#1b3826';
  ctx.textAlign = 'center';
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.fillText('MONOPOLY 3D · EDICIÓN NAZARENA', S / 2, 294);

  ctx.fillStyle = '#334e3c';
  ctx.font = '700 20px system-ui, sans-serif';
  ctx.fillText('PRIVÉ · LA B3 · CLUB KRISTAL  |  IES GONZALO NAZARENO', S / 2, S - 92);

  // Deck outlines in corners
  const drawDeckOutline = (cx, cy, rot, label, color) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillRect(-95, -58, 190, 116);
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(-95, -58, 190, 116);
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.font = '900 22px system-ui, sans-serif';
    ctx.fillText(label, 0, 0);
    ctx.restore();
  };

  drawDeckOutline(186, S - 208, -0.42, 'CAJA NAZARENA', '#b45309');
  drawDeckOutline(S - 186, S - 208, 0.42, 'SUERTE', '#15803d');

  return finalizeTexture(c, 8);
}

export function createWoodTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4a2c18';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const shade = Math.sin(y * 0.08) * 14 + (Math.random() - 0.5) * 10;
    ctx.fillStyle = `rgb(${78 + shade}, ${46 + shade * 0.6}, ${25 + shade * 0.35})`;
    ctx.fillRect(0, y, 512, 2);
  }
  const tex = finalizeTexture(c, 4);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function createSignTexture(text, bg, fg, border = '#ffffff') {
  const c = makeCanvas(512, 160);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 144);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 54px system-ui, sans-serif';
  ctx.fillText(text, 256, 84, 460);
  return finalizeTexture(c, 4);
}

export function createDieFaceTexture(num) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');

  // Ivory rounded face
  const grad = ctx.createRadialGradient(S * 0.38, S * 0.35, 16, S / 2, S / 2, S * 0.7);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(1, '#ebe6d8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, S, S);

  ctx.strokeStyle = '#d4ccb8';
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, S - 12, S - 12);

  const coords = {
    1: [[0.5, 0.5]],
    2: [[0.28, 0.28], [0.72, 0.72]],
    3: [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]],
    4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
    5: [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]],
    6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]]
  };

  for (const [nx, ny] of coords[num]) {
    ctx.beginPath();
    ctx.arc(nx * S, ny * S, 24, 0, Math.PI * 2);
    ctx.fillStyle = num === 1 ? '#b91c1c' : '#111827';
    ctx.fill();
  }
  return finalizeTexture(c, 4);
}
