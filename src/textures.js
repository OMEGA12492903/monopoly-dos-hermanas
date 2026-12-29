import * as THREE from 'three';
import { GROUP_COLORS } from './data.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, aniso = 8, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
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

// ---------------------------------------------------------
// REALISTIC ARCHITECTURAL & SURFACE PBR TEXTURES
// ---------------------------------------------------------

export function createTerracottaRoofTexture(repX = 3, repY = 2) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9c3d22';
  ctx.fillRect(0, 0, S, S);

  const rows = 8;
  const cols = 8;
  const rh = S / rows;
  const cw = S / cols;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = col * cw + (r % 2 ? cw * 0.5 : 0);
      const y = r * rh;
      const g = ctx.createLinearGradient(x, y, x + cw, y);
      const tint = ((r * 7 + col * 13) % 19) - 9;
      g.addColorStop(0, `rgb(${145 + tint}, ${56 + tint * 0.4}, ${32 + tint * 0.3})`);
      g.addColorStop(0.5, `rgb(${205 + tint}, ${92 + tint * 0.4}, ${56 + tint * 0.3})`);
      g.addColorStop(1, `rgb(${128 + tint}, ${45 + tint * 0.3}, ${25 + tint * 0.2})`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(x % S, y + 1, cw - 1, rh - 2, 4);
      ctx.fill();
      // Shadow lip under each tile row
      ctx.fillStyle = 'rgba(40, 12, 5, 0.38)';
      ctx.fillRect(0, y + rh - 3, S, 3);
    }
  }
  return finalizeTexture(c, 4, repX, repY);
}

export function createStuccoTexture(baseHex = '#f5efe2', repX = 2, repY = 2) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 1800; i++) {
    const a = Math.random() * 0.055;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(90,70,45,${a})`;
    ctx.fillRect(Math.random() * S, Math.random() * S, 2 + Math.random() * 3, 2 + Math.random() * 3);
  }
  return finalizeTexture(c, 4, repX, repY);
}

export function createBrickTexture(repX = 3, repY = 2) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d6c7b2'; // mortar
  ctx.fillRect(0, 0, S, S);
  const rows = 10, cols = 5;
  const rh = S / rows, cw = S / cols;
  for (let r = 0; r < rows; r++) {
    for (let col = -1; col <= cols; col++) {
      const x = col * cw + (r % 2 ? cw * 0.5 : 0);
      const y = r * rh;
      const v = ((r * 17 + col * 29) % 24) - 12;
      ctx.fillStyle = `rgb(${172 + v}, ${84 + v * 0.5}, ${54 + v * 0.4})`;
      ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
    }
  }
  return finalizeTexture(c, 4, repX, repY);
}

export function createCobbleTexture(repX = 8, repY = 8) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#475569';
  ctx.fillRect(0, 0, S, S);
  const rows = 8, cols = 8;
  const rh = S / rows, cw = S / cols;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = col * cw + (r % 2 ? cw * 0.45 : 0);
      const y = r * rh;
      const s = 148 + ((r * 11 + col * 19) % 36);
      ctx.fillStyle = `rgb(${s}, ${s - 6}, ${s - 14})`;
      ctx.beginPath();
      ctx.roundRect((x % S) + 2, y + 2, cw - 4, rh - 4, 4);
      ctx.fill();
    }
  }
  return finalizeTexture(c, 8, repX, repY);
}

export function createGlassBuildingTexture(isNightTint = false) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, 0, S, S);
  for (let r = 0; r < 6; r++) {
    for (let col = 0; col < 4; col++) {
      const x = 10 + col * 60;
      const y = 10 + r * 41;
      const lit = (r * 3 + col * 5) % 3 !== 0;
      const g = ctx.createLinearGradient(x, y, x, y + 30);
      if (lit && isNightTint) {
        g.addColorStop(0, '#fef08a');
        g.addColorStop(1, '#f59e0b');
      } else {
        g.addColorStop(0, '#0f2942');
        g.addColorStop(0.45, '#38bdf8');
        g.addColorStop(1, '#0c4a6e');
      }
      ctx.fillStyle = g;
      ctx.fillRect(x, y, 48, 30);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, 48, 30);
    }
  }
  return finalizeTexture(c, 4);
}

export function createBasketballCourtTexture() {
  const c = makeCanvas(512, 320);
  const ctx = c.getContext('2d');
  // Classic Spanish IES green/blue patio court
  ctx.fillStyle = '#2d6a4f';
  ctx.fillRect(0, 0, 512, 320);
  ctx.fillStyle = '#40916c';
  ctx.fillRect(22, 22, 468, 276);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.strokeRect(22, 22, 468, 276);
  // Center line & circle
  ctx.beginPath();
  ctx.moveTo(256, 22); ctx.lineTo(256, 298);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(256, 160, 44, 0, Math.PI * 2);
  ctx.stroke();
  // Keys
  ctx.fillStyle = '#b45309';
  ctx.fillRect(22, 108, 76, 104);
  ctx.fillRect(414, 108, 76, 104);
  ctx.strokeRect(22, 108, 76, 104);
  ctx.strokeRect(414, 108, 76, 104);
  ctx.beginPath();
  ctx.arc(98, 160, 52, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(414, 160, 52, Math.PI / 2, -Math.PI / 2);
  ctx.stroke();
  return finalizeTexture(c, 4);
}

export function createAsphaltRoadTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#272c35';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const v = 32 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  // Crisp dashed white lane divider
  ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
  ctx.fillRect(122, 18, 12, 76);
  ctx.fillRect(122, 148, 12, 76);
  return finalizeTexture(c, 8, 1, 14);
}

export function createWoodTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#472815';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const shade = Math.sin(y * 0.065) * 16 + Math.sin(y * 0.22) * 5 + (Math.random() - 0.5) * 8;
    ctx.fillStyle = `rgb(${82 + shade}, ${48 + shade * 0.55}, ${26 + shade * 0.3})`;
    ctx.fillRect(0, y, 512, 2);
  }
  // Subtle wood knots
  ctx.strokeStyle = 'rgba(32,16,6,0.28)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(80 + i * 95, 90 + (i * 113) % 340, 26, 9, 0.1, 0, Math.PI * 2);
    ctx.stroke();
  }
  return finalizeTexture(c, 4, 3, 3);
}

export function createSignTexture(text, bg, fg, border = '#ffffff', sub = '') {
  const c = makeCanvas(512, 160);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 160);
  g.addColorStop(0, bg);
  g.addColorStop(1, '#090d16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 160);

  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 144);
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, 476, 124);

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = sub ? '900 48px system-ui, sans-serif' : '900 54px system-ui, sans-serif';
  ctx.fillText(text, 256, sub ? 66 : 84, 456);
  if (sub) {
    ctx.fillStyle = border;
    ctx.font = '800 24px system-ui, sans-serif';
    ctx.fillText(sub, 256, 118, 440);
  }
  return finalizeTexture(c, 4);
}

export function createSkyTexture(isNight) {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  if (isNight) {
    g.addColorStop(0, '#040714');
    g.addColorStop(0.52, '#0c1534');
    g.addColorStop(0.82, '#1a234e');
    g.addColorStop(1, '#1e1b3a');
  } else {
    // Warm Andalusian golden-blue afternoon sky
    g.addColorStop(0, '#1d6fb8');
    g.addColorStop(0.45, '#68b5e8');
    g.addColorStop(0.78, '#cde7f7');
    g.addColorStop(0.94, '#fde6be');
    g.addColorStop(1, '#f8cfa0');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  if (isNight) {
    for (let i = 0; i < 420; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 340;
      const r = Math.random() < 0.12 ? 1.8 : 0.9;
      ctx.fillStyle = `rgba(255,255,255,${0.4 + Math.random() * 0.6})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return finalizeTexture(c, 2);
}

// ---------------------------------------------------------
// BOARD TILE & CENTER PLAZA TEXTURES
// ---------------------------------------------------------

export function createTileTexture(tile) {
  const isCorner = tile.id % 10 === 0;
  const W = isCorner ? 384 : 256;
  const H = 384;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  if (tile.type === 'station') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#131026');
    grad.addColorStop(1, '#291c4e');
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
    grad.addColorStop(0, '#f6f8f1');
    grad.addColorStop(1, '#e8efe2');
    ctx.fillStyle = grad;
  }
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(0,0,0,0.025)';
  for (let i = 0; i < 160; i++) ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);

  ctx.strokeStyle = '#1b2b21';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, W - 8, H - 8);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (tile.type === 'property') {
    const grp = GROUP_COLORS[tile.group];
    ctx.fillStyle = grp.bg;
    ctx.fillRect(8, 8, W - 16, 86);
    ctx.strokeStyle = '#1b2b21';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(8, 94); ctx.lineTo(W - 8, 94); ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(8, 8, W - 16, 26);

    ctx.fillStyle = '#122017';
    ctx.font = '800 30px system-ui, -apple-system, sans-serif';
    wrapText(ctx, tile.name.toUpperCase(), W / 2, 198, W - 28, 34, 3);

    ctx.strokeStyle = 'rgba(27,43,33,0.2)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(42, 290); ctx.lineTo(W - 42, 290); ctx.stroke();

    ctx.fillStyle = '#163020';
    ctx.font = '900 38px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${tile.price}€`, W / 2, 336);
  } else if (tile.type === 'station') {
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
    ctx.fillStyle = '#ffedd5';
    ctx.fillRect(W * 0.26, 8, W * 0.74 - 8, H * 0.72);
    ctx.fillStyle = '#c2410c';
    for (let x = W * 0.30; x < W - 16; x += 26) ctx.fillRect(x, 8, 7, H * 0.72);
    ctx.strokeStyle = '#1b2b21';
    ctx.lineWidth = 7;
    ctx.strokeRect(W * 0.26, 8, W * 0.74 - 8, H * 0.72);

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

  // Andalusian marble-and-sage stone courtyard
  const grad = ctx.createRadialGradient(S / 2, S / 2, 60, S / 2, S / 2, S * 0.72);
  grad.addColorStop(0, '#f2f7ec');
  grad.addColorStop(0.65, '#dcebd4');
  grad.addColorStop(1, '#c3d9b9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, S, S);

  // Ornamental Sevillian azulejo outer border
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 14;
  ctx.strokeRect(24, 24, S - 48, S - 48);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 5;
  ctx.strokeRect(42, 42, S - 84, S - 84);

  // Diagonal Andalusian plaza stone pavers
  ctx.strokeStyle = 'rgba(45, 79, 57, 0.13)';
  ctx.lineWidth = 2;
  for (let i = 60; i < S - 60; i += 44) {
    ctx.beginPath(); ctx.moveTo(i, 60); ctx.lineTo(i, S - 60); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(60, i); ctx.lineTo(S - 60, i); ctx.stroke();
  }

  // Velvet Dice Arena Circle
  ctx.save();
  ctx.beginPath();
  ctx.arc(S / 2, S / 2 + 24, 212, 0, Math.PI * 2);
  const arenaGrad = ctx.createRadialGradient(S / 2, S / 2 + 24, 20, S / 2, S / 2 + 24, 212);
  arenaGrad.addColorStop(0, '#1e523a');
  arenaGrad.addColorStop(1, '#0f2d1f');
  ctx.fillStyle = arenaGrad;
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#d97706';
  ctx.stroke();
  ctx.restore();

  // Dos Hermanas Banner
  ctx.save();
  ctx.translate(S / 2, 188);
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(-314, -56, 628, 112);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(-306, -48, 612, 96);
  ctx.strokeStyle = '#fef3c7';
  ctx.lineWidth = 6;
  ctx.strokeRect(-298, -40, 596, 80);

  ctx.fillStyle = '#fffbeb';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 58px system-ui, -apple-system, sans-serif';
  ctx.fillText('DOS HERMANAS', 0, 2);
  ctx.restore();

  ctx.fillStyle = '#1b3826';
  ctx.textAlign = 'center';
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.fillText('MONOPOLY 3D · EDICIÓN NAZARENA', S / 2, 274);

  ctx.fillStyle = '#334e3c';
  ctx.font = '700 19px system-ui, sans-serif';
  ctx.fillText('PRIVÉ · LA B3 · CLUB KRISTAL  |  IES GONZALO NAZARENO', S / 2, S - 78);

  const drawDeckOutline = (cx, cy, rot, label, color) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.fillRect(-92, -56, 184, 112);
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(-92, -56, 184, 112);
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.font = '900 21px system-ui, sans-serif';
    ctx.fillText(label, 0, 0);
    ctx.restore();
  };

  drawDeckOutline(186, S - 208, -0.42, 'CAJA NAZARENA', '#b45309');
  drawDeckOutline(S - 186, S - 208, 0.42, 'SUERTE', '#15803d');

  return finalizeTexture(c, 8);
}

export function createDieFaceTexture(num) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');

  const grad = ctx.createRadialGradient(S * 0.36, S * 0.34, 16, S / 2, S / 2, S * 0.72);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(1, '#e6e0d0');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, S, S);

  ctx.strokeStyle = '#cfc6b0';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, S - 14, S - 14);

  const coords = {
    1: [[0.5, 0.5]],
    2: [[0.28, 0.28], [0.72, 0.72]],
    3: [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]],
    4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
    5: [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]],
    6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]]
  };

  for (const [nx, ny] of coords[num]) {
    // Recessed pip shadow
    ctx.beginPath();
    ctx.arc(nx * S + 2, ny * S + 3, 25, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(nx * S, ny * S, 24, 0, Math.PI * 2);
    ctx.fillStyle = num === 1 ? '#b91c1c' : '#111827';
    ctx.fill();
  }
  return finalizeTexture(c, 4);
}
