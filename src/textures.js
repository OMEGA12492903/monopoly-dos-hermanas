import * as THREE from 'three';
import { GROUP_COLORS } from './data.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, aniso = 4, repeatX = 1, repeatY = 1) {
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
  shown.forEach((line, i) => ctx.fillText(line, x, y - totalH / 2 + i * lineHeight));
}

// Soft radial AO contact shadow texture for grounded buildings
export function createContactShadowTexture() {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S * 0.48);
  g.addColorStop(0, 'rgba(10, 14, 12, 0.85)');
  g.addColorStop(0.65, 'rgba(10, 14, 12, 0.35)');
  g.addColorStop(1, 'rgba(10, 14, 12, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return finalizeTexture(c, 2);
}

// ---------------------------------------------------------
// MASTERPIECE CENTER CITY MAP (MONOPOLY PLUS STYLE!)
// ---------------------------------------------------------
export function createCityGroundTexture() {
  const S = 2048;
  // Render at crisp 1024x1024 (4x less VRAM & 4x faster boot!) using logical 2048 coords
  const c = makeCanvas(1024, 1024);
  const ctx = c.getContext('2d');
  ctx.scale(0.5, 0.5);

  // Warm sunlit cream-travertine Andalusian city plaza base
  const baseGrad = ctx.createRadialGradient(S / 2, S / 2, 120, S / 2, S / 2, S * 0.72);
  baseGrad.addColorStop(0, '#ebe3d0');
  baseGrad.addColorStop(0.6, '#ddd3be');
  baseGrad.addColorStop(1, '#cfc3aa');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, S, S);

  // Fine warm stone paving joints
  ctx.strokeStyle = 'rgba(100, 86, 65, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= S; i += 64) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(S, i); ctx.stroke();
  }

  // 4 Distinct Lush District Zones (matching our 3D landmarks!)
  // NW: Parque de la Alquería lush green lawn
  ctx.save();
  ctx.fillStyle = '#4e8a38';
  ctx.beginPath(); ctx.roundRect(48, 48, 690, 690, 42); ctx.fill();
  ctx.strokeStyle = '#d6c7a7'; ctx.lineWidth = 14; ctx.stroke();
  // Gravel park paths inside Alquería
  ctx.strokeStyle = '#e5d8bc'; ctx.lineWidth = 54; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(96, 690); ctx.quadraticCurveTo(390, 410, 690, 120); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(140, 150); ctx.quadraticCurveTo(380, 390, 670, 660); ctx.stroke();
  ctx.restore();

  // NE: Feria Vistazul + Gran Hipódromo warm albero (Sevillian golden sand!) + emerald turf
  ctx.save();
  ctx.fillStyle = '#e8c474'; // authentic Sevillian Feria albero sand!
  ctx.beginPath(); ctx.roundRect(S - 738, 48, 690, 690, 42); ctx.fill();
  ctx.strokeStyle = '#c49844'; ctx.lineWidth = 10; ctx.stroke();
  // Hipódromo emerald grass strip on east-mid side
  ctx.fillStyle = '#2f7a38';
  ctx.beginPath(); ctx.roundRect(S - 490, 770, 442, 490, 36); ctx.fill();
  ctx.restore();

  // SW: IES Gonzalo Nazareno paved school campus courtyard
  ctx.save();
  ctx.fillStyle = '#cad2da';
  ctx.beginPath(); ctx.roundRect(48, S - 738, 690, 690, 42); ctx.fill();
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 10; ctx.stroke();
  // Painted green/terracotta school sports court inside SW courtyard!
  ctx.fillStyle = '#2d7052';
  ctx.fillRect(104, S - 365, 450, 265);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
  ctx.strokeRect(118, S - 351, 422, 237);
  ctx.beginPath(); ctx.moveTo(329, S - 351); ctx.lineTo(329, S - 114); ctx.stroke();
  ctx.beginPath(); ctx.arc(329, S - 232, 44, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#c25921';
  ctx.fillRect(118, S - 275, 68, 86);
  ctx.fillRect(472, S - 275, 68, 86);
  ctx.strokeRect(118, S - 275, 68, 86);
  ctx.strokeRect(472, S - 275, 68, 86);
  ctx.restore();

  // SE: Plaza de la Constitución Andalusian patterned mosaic courtyard
  ctx.save();
  ctx.fillStyle = '#efe5cf';
  ctx.beginPath(); ctx.roundRect(S - 738, S - 738, 690, 690, 42); ctx.fill();
  ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 12; ctx.stroke();
  ctx.strokeStyle = '#d97706'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(S - 718, S - 718, 650, 650, 32); ctx.stroke();
  ctx.restore();

  // Grand Cruciform Asphalt Boulevards + Central Roundabout!
  const roadW = 148;
  ctx.fillStyle = '#333a45';
  // Horizontal & Vertical avenues connecting into the central roundabout
  ctx.fillRect(S / 2 - roadW / 2, 240, roadW, S - 480);
  ctx.fillRect(240, S / 2 - roadW / 2, S - 480, roadW);

  // Roundabout asphalt ring
  ctx.beginPath();
  ctx.arc(S / 2, S / 2, 452, 0, Math.PI * 2);
  ctx.fillStyle = '#333a45';
  ctx.fill();

  // Crisp sidewalks / curb trim around avenues & roundabout
  ctx.strokeStyle = '#f3ece0';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(S / 2, S / 2, 458, 0, Math.PI * 2);
  ctx.stroke();

  // Dashed road lane markings on roundabout
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.68)';
  ctx.lineWidth = 6;
  ctx.setLineDash([28, 24]);
  ctx.beginPath();
  ctx.arc(S / 2, S / 2, 396, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Zebra crosswalks on the 4 avenues
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  const drawZebra = (x, y, horiz) => {
    for (let i = -3; i <= 3; i++) {
      if (horiz) ctx.fillRect(x + i * 19 - 5, y - 22, 10, 44);
      else ctx.fillRect(x - 22, y + i * 19 - 5, 44, 10);
    }
  };
  drawZebra(S / 2, S / 2 - 492, true);
  drawZebra(S / 2, S / 2 + 492, true);
  drawZebra(S / 2 - 492, S / 2, false);
  drawZebra(S / 2 + 492, S / 2, false);

  // Center Velvet Dice Arena inside Roundabout
  ctx.save();
  ctx.beginPath();
  ctx.arc(S / 2, S / 2, 332, 0, Math.PI * 2);
  const arenaGrad = ctx.createRadialGradient(S / 2, S / 2, 30, S / 2, S / 2, 332);
  arenaGrad.addColorStop(0, '#1e5b3f');
  arenaGrad.addColorStop(0.75, '#133d2a');
  arenaGrad.addColorStop(1, '#0b2619');
  ctx.fillStyle = arenaGrad;
  ctx.fill();
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#d97706';
  ctx.stroke();
  // Subtle compass emblem inside velvet arena
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(S / 2, S / 2, 278, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(254, 243, 199, 0.28)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 44px system-ui, sans-serif';
  ctx.fillText('DOS HERMANAS', S / 2, S / 2 - 196);
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.fillText('EDICIÓN NAZARENA 3D', S / 2, S / 2 + 206);
  ctx.restore();

  // Outer Azulejo Trim around the entire city diorama
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 16;
  ctx.strokeRect(12, 12, S - 24, S - 24);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, S - 56, S - 56);

  return finalizeTexture(c, 8);
}

// ---------------------------------------------------------
// REALISTIC ARCHITECTURAL TEXTURES (Roofs, Stucco, Brick, Glass, Signs)
// ---------------------------------------------------------
export function createTerracottaRoofTexture(repX = 3, repY = 2) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9c3e23';
  ctx.fillRect(0, 0, S, S);
  const rows = 8, cols = 8;
  const rh = S / rows, cw = S / cols;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = col * cw + (r % 2 ? cw * 0.5 : 0);
      const y = r * rh;
      const t = ((r * 7 + col * 13) % 21) - 10;
      const g = ctx.createLinearGradient(x, y, x + cw, y);
      g.addColorStop(0, `rgb(${148 + t}, ${58 + t * 0.4}, ${33 + t * 0.3})`);
      g.addColorStop(0.5, `rgb(${214 + t}, ${98 + t * 0.4}, ${58 + t * 0.3})`);
      g.addColorStop(1, `rgb(${132 + t}, ${47 + t * 0.3}, ${26 + t * 0.2})`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.roundRect(x % S, y + 1, cw - 1, rh - 2, 4); ctx.fill();
      ctx.fillStyle = 'rgba(38, 12, 5, 0.36)';
      ctx.fillRect(0, y + rh - 3, S, 3);
    }
  }
  return finalizeTexture(c, 4, repX, repY);
}

export function createStuccoTexture(baseHex = '#f7f1e3', repX = 2, repY = 2) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 1600; i++) {
    const a = Math.random() * 0.05;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(92,70,45,${a})`;
    ctx.fillRect(Math.random() * S, Math.random() * S, 3, 3);
  }
  return finalizeTexture(c, 4, repX, repY);
}

export function createBrickTexture(repX = 3, repY = 2) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ddd0bc';
  ctx.fillRect(0, 0, S, S);
  const rows = 10, cols = 5, rh = S / rows, cw = S / cols;
  for (let r = 0; r < rows; r++) {
    for (let col = -1; col <= cols; col++) {
      const x = col * cw + (r % 2 ? cw * 0.5 : 0);
      const y = r * rh;
      const v = ((r * 17 + col * 29) % 24) - 12;
      ctx.fillStyle = `rgb(${178 + v}, ${88 + v * 0.5}, ${58 + v * 0.4})`;
      ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
    }
  }
  return finalizeTexture(c, 4, repX, repY);
}

export function createGlassBuildingTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dce4ee';
  ctx.fillRect(0, 0, S, S);
  for (let r = 0; r < 6; r++) {
    for (let col = 0; col < 4; col++) {
      const x = 10 + col * 60, y = 10 + r * 41;
      const g = ctx.createLinearGradient(x, y, x, y + 30);
      g.addColorStop(0, '#0f2942');
      g.addColorStop(0.5, '#38bdf8');
      g.addColorStop(1, '#0c4a6e');
      ctx.fillStyle = g;
      ctx.fillRect(x, y, 48, 30);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, 48, 30);
    }
  }
  return finalizeTexture(c, 4);
}

export function createWoodTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4a2b17';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const shade = Math.sin(y * 0.06) * 16 + Math.sin(y * 0.2) * 5 + (Math.random() - 0.5) * 7;
    ctx.fillStyle = `rgb(${86 + shade}, ${50 + shade * 0.55}, ${27 + shade * 0.3})`;
    ctx.fillRect(0, y, 512, 2);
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
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = sub ? '900 46px system-ui, sans-serif' : '900 54px system-ui, sans-serif';
  ctx.fillText(text, 256, sub ? 66 : 84, 456);
  if (sub) {
    ctx.fillStyle = border;
    ctx.font = '800 24px system-ui, sans-serif';
    ctx.fillText(sub, 256, 118, 440);
  }
  return finalizeTexture(c, 4);
}

export function createSkyTexture(theme = 'day') {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);

  if (theme === 'night') {
    g.addColorStop(0, '#040818');
    g.addColorStop(0.45, '#0b1538');
    g.addColorStop(0.72, '#132252');
    g.addColorStop(1, '#070d24');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 1000; i++) {
      const r = Math.random() < 0.14 ? 1.9 : 0.95;
      ctx.fillStyle = `rgba(255,255,255,${0.35 + Math.random() * 0.65})`;
      ctx.beginPath(); ctx.arc(Math.random() * 1024, Math.random() * 512, r, 0, Math.PI * 2); ctx.fill();
    }
  } else if (theme === 'sunset') {
    g.addColorStop(0, '#1e2756');
    g.addColorStop(0.28, '#5f376e');
    g.addColorStop(0.52, '#c85850');
    g.addColorStop(0.72, '#f2954e');
    g.addColorStop(0.88, '#f8be6c');
    g.addColorStop(1, '#9c433e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);
    // Warm sunlit clouds & horizon glow across middle-lower band
    const sunBlobs = [
      [280, 320, 260, 'rgba(255, 240, 185, 0.55)'],
      [720, 360, 240, 'rgba(255, 165, 100, 0.35)'],
      [512, 410, 280, 'rgba(236, 98, 92, 0.32)']
    ];
    for (const [bx, by, br, col] of sunBlobs) {
      const sg = ctx.createRadialGradient(bx, by, 10, bx, by, br);
      sg.addColorStop(0, col); sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg; ctx.fillRect(0, 0, 1024, 512);
    }
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = `rgba(255,248,220,${0.18 + Math.random() * 0.4})`;
      ctx.beginPath(); ctx.arc(Math.random() * 1024, Math.random() * 240, 1.1, 0, Math.PI * 2); ctx.fill();
    }
  } else if (theme === 'galaxy') {
    g.addColorStop(0, '#040212');
    g.addColorStop(0.35, '#0b082b');
    g.addColorStop(0.68, '#120d3d');
    g.addColorStop(1, '#050316');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);

    // Vivid Cosmic Nebula Clouds visible from EVERY angle (upper & lower hemisphere!)
    const blobs = [
      [180, 220, 250, 'rgba(99, 102, 241, 0.38)'],
      [360, 350, 260, 'rgba(56, 189, 248, 0.34)'],
      [560, 260, 280, 'rgba(168, 85, 247, 0.40)'],
      [740, 380, 250, 'rgba(236, 72, 153, 0.32)'],
      [880, 240, 240, 'rgba(34, 211, 238, 0.30)'],
      [220, 410, 240, 'rgba(192, 132, 252, 0.34)'],
      [512, 420, 220, 'rgba(59, 130, 246, 0.32)'],
      [680, 160, 200, 'rgba(251, 191, 36, 0.16)']
    ];
    for (const [bx, by, br, col] of blobs) {
      const ng = ctx.createRadialGradient(bx, by, 10, bx, by, br);
      ng.addColorStop(0, col); ng.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ng; ctx.fillRect(0, 0, 1024, 512);
    }

    // Diagonal Milky Way dust ribbon
    ctx.save();
    ctx.translate(512, 310);
    ctx.rotate(-0.18);
    const mw = ctx.createLinearGradient(0, -130, 0, 130);
    mw.addColorStop(0, 'rgba(0,0,0,0)');
    mw.addColorStop(0.5, 'rgba(186, 230, 253, 0.28)');
    mw.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = mw;
    ctx.fillRect(-640, -130, 1280, 260);
    ctx.restore();

    const starCols = ['#ffffff', '#dbeafe', '#fef08a', '#f5d0fe', '#bae6fd'];
    for (let i = 0; i < 1800; i++) {
      const bright = Math.random();
      const r = bright > 0.96 ? 2.3 : bright > 0.84 ? 1.4 : 0.85;
      ctx.fillStyle = starCols[i % starCols.length];
      ctx.globalAlpha = 0.4 + bright * 0.6;
      ctx.beginPath(); ctx.arc(Math.random() * 1024, Math.random() * 512, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else {
    // Classic sunlit Andalusian afternoon sky (clear blue + sunlit warm clouds across full view)
    g.addColorStop(0, '#1e6eb8');
    g.addColorStop(0.4, '#54a6e2');
    g.addColorStop(0.68, '#9fd3f5');
    g.addColorStop(0.86, '#dff0fb');
    g.addColorStop(1, '#c3e0f4');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);
    // Soft painted sunny cloud wisps
    for (let i = 0; i < 14; i++) {
      const cx = (i * 97 + 40) % 1024;
      const cy = 220 + (i % 4) * 58;
      const cg = ctx.createRadialGradient(cx, cy, 8, cx, cy, 110 + (i % 3) * 35);
      cg.addColorStop(0, 'rgba(255,255,255,0.42)');
      cg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, 1024, 512);
    }
  }
  return finalizeTexture(c, 2);
}

// ---------------------------------------------------------
// PREMIUM BEVELED MONOPOLY TILE TEXTURES
// ---------------------------------------------------------
export function createTileTexture(tile) {
  const isCorner = tile.id % 10 === 0;
  const W = isCorner ? 384 : 256;
  const H = 384;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  if (tile.type === 'station') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#131029');
    grad.addColorStop(1, '#2b1c54');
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
    ctx.fillStyle = '#ebedf0';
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
    grad.addColorStop(0, '#faf8f2');
    grad.addColorStop(1, '#ede8dc');
    ctx.fillStyle = grad;
  }
  ctx.fillRect(0, 0, W, H);

  // Subtle marble border inset
  ctx.strokeStyle = '#1e2c23';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, W - 8, H - 8);
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, W - 24, H - 24);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (tile.type === 'property') {
    const grp = GROUP_COLORS[tile.group];
    ctx.fillStyle = grp.bg;
    ctx.fillRect(8, 8, W - 16, 86);
    ctx.strokeStyle = '#1e2c23';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(8, 94); ctx.lineTo(W - 8, 94); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillRect(8, 8, W - 16, 26);

    ctx.fillStyle = '#122017';
    ctx.font = '800 30px system-ui, -apple-system, sans-serif';
    wrapText(ctx, tile.name.toUpperCase(), W / 2, 198, W - 28, 34, 3);

    ctx.strokeStyle = 'rgba(27,43,33,0.18)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(42, 290); ctx.lineTo(W - 42, 290); ctx.stroke();

    ctx.fillStyle = '#163020';
    ctx.font = '900 38px system-ui, -apple-system, sans-serif';
    ctx.fillText(`ℳ ${tile.price}`, W / 2, 336);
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
    ctx.fillText(`ℳ ${tile.price}`, W / 2, 332);
  } else if (tile.type === 'jail') {
    ctx.fillStyle = '#ffedd5';
    ctx.fillRect(W * 0.26, 8, W * 0.74 - 8, H * 0.72);
    ctx.fillStyle = '#c2410c';
    for (let x = W * 0.30; x < W - 16; x += 26) ctx.fillRect(x, 8, 7, H * 0.72);
    ctx.strokeStyle = '#1e2c23';
    ctx.lineWidth = 7;
    ctx.strokeRect(W * 0.26, 8, W * 0.74 - 8, H * 0.72);

    ctx.fillStyle = 'rgba(255,247,237,0.96)';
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
    ctx.fillText('COBRA ℳ 200', W / 2, 245);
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
    ctx.fillText('SIN COBRAR ℳ 200', W / 2, 326);
  } else {
    ctx.font = '76px serif';
    ctx.fillText(tile.icon || '📍', W / 2, 108);
    ctx.fillStyle = tile.type === 'festivity' ? '#7c2d12' : '#14261c';
    ctx.font = '900 30px system-ui, sans-serif';
    wrapText(ctx, tile.name.toUpperCase(), W / 2, 224, W - 26, 35, 3);
    const footer = tile.type === 'tax' ? `PAGA ℳ ${tile.amount}`
      : tile.type === 'utility' ? `ℳ ${tile.price}`
      : tile.type === 'festivity' ? `+ℳ ${tile.bonus}`
      : tile.type === 'chance' ? 'ROBA CARTA' : 'COMUNIDAD';
    ctx.fillStyle = tile.type === 'tax' ? '#b91c1c' : tile.type === 'festivity' ? '#c2410c' : '#1e3a29';
    ctx.font = '900 30px system-ui, sans-serif';
    ctx.fillText(footer, W / 2, 330);
  }
  return finalizeTexture(c, 4);
}

export function createDieFaceTexture(num) {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(S * 0.35, S * 0.32, 16, S / 2, S / 2, S * 0.72);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(1, '#eae3d3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, S, S);
  const coords = {
    1: [[0.5, 0.5]],
    2: [[0.28, 0.28], [0.72, 0.72]],
    3: [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]],
    4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
    5: [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]],
    6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]]
  };
  for (const [nx, ny] of coords[num]) {
    ctx.beginPath(); ctx.arc(nx * S + 2, ny * S + 3, 24, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fill();
    ctx.beginPath(); ctx.arc(nx * S, ny * S, 23, 0, Math.PI * 2); ctx.fillStyle = num === 1 ? '#b91c1c' : '#111827'; ctx.fill();
  }
  return finalizeTexture(c, 4);
}
