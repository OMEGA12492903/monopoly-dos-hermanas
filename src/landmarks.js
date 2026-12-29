import * as THREE from 'three';
import {
  createSignTexture,
  createTerracottaRoofTexture,
  createStuccoTexture,
  createBrickTexture,
  createGlassBuildingTexture,
  createBasketballCourtTexture,
  createCobbleTexture
} from './textures.js';

function shadow(mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = shadow(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat));
  m.position.set(x, y, z);
  return m;
}

function cyl(rt, rb, h, seg, mat, x = 0, y = 0, z = 0) {
  const m = shadow(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat));
  m.position.set(x, y, z);
  return m;
}

// Detailed sculpted Andalusian trees (Orange, Cypress, Palm)
function createOrangeTree(scale = 1) {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.92 });
  g.add(cyl(0.055 * scale, 0.085 * scale, 0.48 * scale, 8, trunkMat, 0, 0.24 * scale, 0));
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x1b5e2b, roughness: 0.78 });
  const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x267a38, roughness: 0.75 });
  const puffs = [
    [0, 0.6, 0, 0.3, leafMat],
    [0.14, 0.54, 0.1, 0.2, leafMat2],
    [-0.14, 0.58, -0.08, 0.22, leafMat2],
    [0.04, 0.72, -0.1, 0.19, leafMat]
  ];
  for (const [px, py, pz, r, m] of puffs) {
    const p = shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(r * scale, 1), m));
    p.position.set(px * scale, py * scale, pz * scale);
    g.add(p);
  }
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35 });
  [[0.22, 0.58, 0.16], [-0.21, 0.62, 0.14], [0.06, 0.78, -0.16], [-0.12, 0.5, -0.2], [0.16, 0.66, -0.14]].forEach(([ox, oy, oz]) => {
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.045 * scale, 7, 7), orangeMat);
    o.position.set(ox * scale, oy * scale, oz * scale);
    g.add(o);
  });
  return g;
}

function createCypress(scale = 1) {
  const g = new THREE.Group();
  g.add(cyl(0.04 * scale, 0.06 * scale, 0.26 * scale, 7,
    new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 }), 0, 0.13 * scale, 0));
  const m = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.85 });
  const c1 = shadow(new THREE.Mesh(new THREE.ConeGeometry(0.19 * scale, 0.95 * scale, 9), m));
  c1.position.y = 0.68 * scale;
  g.add(c1);
  return g;
}

function createPalmTree(scale = 1) {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c5836, roughness: 0.9 });
  for (let i = 0; i < 4; i++) {
    const seg = cyl(0.055 * scale, 0.072 * scale, 0.24 * scale, 7, trunkMat, Math.sin(i * 0.25) * 0.03 * scale, (0.12 + i * 0.22) * scale, 0);
    g.add(seg);
  }
  const frondMat = new THREE.MeshStandardMaterial({ color: 0x228b22, roughness: 0.72, side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const frond = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.12 * scale, 0.025 * scale, 0.56 * scale), frondMat));
    frond.position.set(Math.sin(a) * 0.24 * scale, 0.94 * scale, Math.cos(a) * 0.24 * scale);
    frond.rotation.y = a;
    frond.rotation.x = 0.42;
    g.add(frond);
  }
  return g;
}

function createMiniCar(bodyColor, nightEmissives) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.45, roughness: 0.28 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.15 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });

  g.add(box(0.26, 0.11, 0.52, bodyMat, 0, 0.1, 0));
  g.add(box(0.22, 0.09, 0.26, glassMat, 0, 0.19, -0.02));
  [[-0.13, 0.15], [0.13, 0.15], [-0.13, -0.15], [0.13, -0.15]].forEach(([wx, wz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 10), wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(wx, 0.055, wz);
    g.add(w);
  });

  const headMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef08a, emissiveIntensity: 0.3 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.3 });
  nightEmissives.push({ mat: headMat, day: 0.2, night: 2.5 });
  nightEmissives.push({ mat: tailMat, day: 0.2, night: 2.2 });
  g.add(box(0.05, 0.04, 0.02, headMat, -0.08, 0.11, 0.265));
  g.add(box(0.05, 0.04, 0.02, headMat, 0.08, 0.11, 0.265));
  g.add(box(0.05, 0.035, 0.02, tailMat, -0.08, 0.11, -0.265));
  g.add(box(0.05, 0.035, 0.02, tailMat, 0.08, 0.11, -0.265));
  return g;
}

function createStreetLamp(lampBulbMat, scale = 1) {
  const g = new THREE.Group();
  const iron = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.7, roughness: 0.35 });
  g.add(cyl(0.05 * scale, 0.08 * scale, 0.14 * scale, 8, iron, 0, 0.07 * scale, 0));
  g.add(cyl(0.028 * scale, 0.042 * scale, 0.92 * scale, 8, iron, 0, 0.56 * scale, 0));
  g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.1 * scale, 0), lampBulbMat).translateY(1.06 * scale));
  g.add(new THREE.Mesh(new THREE.ConeGeometry(0.12 * scale, 0.08 * scale, 6), iron).translateY(1.16 * scale));
  return g;
}

function createBench(x = 0, y = 0, z = 0, rotY = 0) {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.8 });
  const iron = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.4 });
  g.add(box(0.36, 0.03, 0.13, wood, 0, 0.11, 0));
  g.add(box(0.36, 0.11, 0.03, wood, 0, 0.18, -0.05));
  g.add(box(0.03, 0.11, 0.13, iron, -0.15, 0.055, 0));
  g.add(box(0.03, 0.11, 0.13, iron, 0.15, 0.055, 0));
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  return g;
}

function createFlag(colorHex, x, y, z, animatedCallbacks) {
  const g = new THREE.Group();
  const pole = cyl(0.015, 0.018, 0.72, 6, new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.25 }), 0, 0.36, 0);
  g.add(pole);
  const cloth = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.14, 0.015),
    new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.7 })
  );
  cloth.position.set(0.12, 0.64, 0);
  g.add(cloth);
  g.position.set(x, y, z);
  animatedCallbacks.push((time) => {
    cloth.rotation.y = Math.sin(time * 3.8 + x * 4) * 0.26;
  });
  return g;
}

export function buildAllLandmarks(scene, getTileTransform, nightEmissives, animatedCallbacks) {
  const landmarksGroup = new THREE.Group();
  scene.add(landmarksGroup);

  // Shared high-detail PBR materials
  const stuccoMat = new THREE.MeshStandardMaterial({ map: createStuccoTexture('#f7f2e6', 2, 2), roughness: 0.82 });
  const warmOchreMat = new THREE.MeshStandardMaterial({ map: createStuccoTexture('#e8a848', 2, 2), roughness: 0.78 });
  const brickMat = new THREE.MeshStandardMaterial({ map: createBrickTexture(3, 2), roughness: 0.85 });
  const roofTileMat = new THREE.MeshStandardMaterial({ map: createTerracottaRoofTexture(3, 2), roughness: 0.78 });
  const cobbleMat = new THREE.MeshStandardMaterial({ map: createCobbleTexture(4, 4), roughness: 0.88 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.68, roughness: 0.32 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.14 });
  const glassDayMat = new THREE.MeshStandardMaterial({ map: createGlassBuildingTexture(false), metalness: 0.45, roughness: 0.15 });
  const glassWindowMat = new THREE.MeshStandardMaterial({
    color: 0x263448, emissive: 0xffd166, emissiveIntensity: 0.12, roughness: 0.22, metalness: 0.35
  });
  const lampBulbMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfbbf24, emissiveIntensity: 0.35 });
  nightEmissives.push({ mat: glassWindowMat, day: 0.1, night: 1.55 });
  nightEmissives.push({ mat: lampBulbMat, day: 0.25, night: 3.0 });

  function mountOutsideTile(tileId, model, extraOut = 1.62, extraY = 0) {
    const t = getTileTransform(tileId);
    const holder = new THREE.Group();
    holder.position.set(t.x + t.outX * extraOut, t.y + extraY, t.z + t.outZ * extraOut);
    holder.rotation.y = t.rotY + Math.PI;
    holder.add(model);
    landmarksGroup.add(holder);
    return holder;
  }

  // ------------------------------------------------------------------
  // 1. IES GONZALO NAZARENO (Tile 10 — LA CÁRCEL) — Detailed U-Campus + Court + Flags
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    // Perimeter paved base
    g.add(box(3.3, 0.1, 2.75, cobbleMat, 0, 0.05, 0));

    // Painted Green/Orange Spanish High School Basketball Patio Court!
    const courtMat = new THREE.MeshStandardMaterial({ map: createBasketballCourtTexture(), roughness: 0.85 });
    const court = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.05), courtMat);
    court.rotation.x = -Math.PI / 2;
    court.position.set(0, 0.106, 0.56);
    court.receiveShadow = true;
    g.add(court);

    // Two detailed basketball hoops with glass backboards & orange rims
    [-0.78, 0.78].forEach((hx) => {
      g.add(cyl(0.025, 0.03, 0.52, 6, darkMetal, hx, 0.36, 0.56));
      g.add(box(0.03, 0.2, 0.28, new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 }), hx + (hx < 0 ? 0.06 : -0.06), 0.58, 0.56));
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 12), new THREE.MeshStandardMaterial({ color: 0xea580c }));
      rim.rotation.x = Math.PI / 2;
      rim.position.set(hx + (hx < 0 ? 0.13 : -0.13), 0.53, 0.56);
      g.add(rim);
    });

    // Main 2-Story Academic Building + Left & Right Wings (U-shape)
    g.add(box(2.75, 1.05, 0.92, stuccoMat, 0, 0.62, -0.68));
    g.add(box(2.82, 0.22, 0.98, brickMat, 0, 0.21, -0.68)); // brick plinth base
    g.add(box(0.68, 0.95, 0.78, stuccoMat, -1.04, 0.58, -0.02)); // Left wing (Jefatura / Detention!)
    g.add(box(0.68, 0.95, 0.78, stuccoMat, 1.04, 0.58, -0.02));  // Right wing

    // Terracotta Tiled Hipped Roofs
    const mainRoof = shadow(new THREE.Mesh(new THREE.ConeGeometry(2.02, 0.48, 4), roofTileMat));
    mainRoof.rotation.y = Math.PI / 4;
    mainRoof.scale.set(1.12, 1, 0.46);
    mainRoof.position.set(0, 1.38, -0.68);
    g.add(mainRoof);
    [-1.04, 1.04].forEach((wx) => {
      const wr = shadow(new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.32, 4), roofTileMat));
      wr.rotation.y = Math.PI / 4;
      wr.position.set(wx, 1.21, -0.02);
      g.add(wr);
    });

    // Covered Main Entrance Canopy + Double Glass Doors + Steps
    g.add(box(0.76, 0.08, 0.42, warmOchreMat, 0, 0.54, -0.04));
    g.add(cyl(0.03, 0.03, 0.44, 6, chromeMat, -0.32, 0.32, 0.12));
    g.add(cyl(0.03, 0.03, 0.44, 6, chromeMat, 0.32, 0.32, 0.12));
    g.add(box(0.46, 0.38, 0.05, glassWindowMat, 0, 0.3, -0.21));
    g.add(box(0.68, 0.06, 0.25, cobbleMat, 0, 0.12, -0.05));

    // Detailed Windows with Sills & Detention Iron Bars!
    for (let i = -3; i <= 3; i++) {
      const wx = i * 0.34;
      // Upper floor windows
      g.add(box(0.22, 0.24, 0.04, glassWindowMat, wx, 0.88, -0.21));
      g.add(box(0.26, 0.035, 0.07, warmOchreMat, wx, 0.75, -0.2));
      // Bars on every upper window
      g.add(box(0.02, 0.24, 0.055, darkMetal, wx - 0.05, 0.88, -0.19));
      g.add(box(0.02, 0.24, 0.055, darkMetal, wx + 0.05, 0.88, -0.19));
      if (Math.abs(i) >= 2) {
        g.add(box(0.22, 0.22, 0.04, glassWindowMat, wx, 0.48, -0.21));
      }
    }
    // Detention Bars on Wing Facade
    [-1.04, 1.04].forEach((wx) => {
      g.add(box(0.36, 0.24, 0.04, glassWindowMat, wx, 0.74, 0.38));
      g.add(box(0.36, 0.24, 0.04, glassWindowMat, wx, 0.42, 0.38));
      for (let b = -0.12; b <= 0.12; b += 0.08) {
        g.add(box(0.022, 0.26, 0.06, darkMetal, wx + b, 0.74, 0.4));
        g.add(box(0.022, 0.26, 0.06, darkMetal, wx + b, 0.42, 0.4));
      }
    });

    // Perimeter Wrought-Iron Fence + Brick Gate Pilasters
    for (let x = -1.55; x <= 1.55; x += 0.16) {
      if (Math.abs(x) < 0.34) continue; // open front gate!
      g.add(box(0.025, 0.42, 0.025, darkMetal, x, 0.31, 1.28));
    }
    g.add(box(1.22, 0.03, 0.04, darkMetal, -0.96, 0.49, 1.28));
    g.add(box(1.22, 0.03, 0.04, darkMetal, 0.96, 0.49, 1.28));
    [-1.56, -0.35, 0.35, 1.56].forEach((px) => {
      g.add(box(0.16, 0.56, 0.16, brickMat, px, 0.38, 1.28));
      g.add(box(0.2, 0.05, 0.2, stuccoMat, px, 0.68, 1.28));
    });

    // 3 Animated Flags (Spain, Andalusia, EU)
    g.add(createFlag(0xdc2626, -0.58, 0.1, 1.08, animatedCallbacks));
    g.add(createFlag(0x16a34a, -0.78, 0.1, 1.08, animatedCallbacks));
    g.add(createFlag(0x1d4ed8, -0.98, 0.1, 1.08, animatedCallbacks));
    g.add(createBench(0.95, 0.1, 1.12, 0));
    g.add(createCypress(0.68).translateX(-1.38).translateZ(0.85));
    g.add(createOrangeTree(0.58).translateX(1.38).translateZ(0.85));

    // Monumental Glowing Sign: IES GONZALO NAZARENO
    const signTex = createSignTexture('IES GONZALO NAZARENO', '#7c2d12', '#fef3c7', '#fb923c', 'CÁRCEL · JEFATURA');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xffedd5, emissiveMap: signTex, emissiveIntensity: 0.3 });
    nightEmissives.push({ mat: signMat, day: 0.25, night: 1.55 });
    g.add(box(2.1, 0.5, 0.09, signMat, 0, 1.72, -0.25));
    g.add(cyl(0.03, 0.03, 0.45, 6, darkMetal, -0.82, 1.38, -0.25));
    g.add(cyl(0.03, 0.03, 0.45, 6, darkMetal, 0.82, 1.38, -0.25));

    const t10 = getTileTransform(10);
    const holder = new THREE.Group();
    holder.position.set(t10.x - 2.15, t10.y, t10.z + 2.15);
    holder.rotation.y = Math.PI * 0.25;
    holder.add(g);
    landmarksGroup.add(holder);
  }

  // ------------------------------------------------------------------
  // 2. ESTACIÓN 1/3: PRIVÉ (Tile 5) — Black Marble & Brushed Gold VIP Club
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const onyx = new THREE.MeshStandardMaterial({ color: 0x12101a, metalness: 0.45, roughness: 0.25 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.88, roughness: 0.18, emissive: 0x78350f, emissiveIntensity: 0.25 });
    const warmAmber = new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.65 });
    nightEmissives.push({ mat: gold, day: 0.2, night: 1.2 });
    nightEmissives.push({ mat: warmAmber, day: 0.45, night: 2.2 });

    // Stepped marble plinth
    g.add(box(2.55, 0.12, 1.85, onyx, 0, 0.06, 0.12));
    // Main luxury club volume
    g.add(box(2.25, 1.0, 1.25, onyx, 0, 0.62, -0.1));
    // Brushed gold fluted columns & cantilevered portico
    [-0.85, -0.45, 0.45, 0.85].forEach((cx) => {
      g.add(cyl(0.06, 0.07, 0.92, 12, gold, cx, 0.58, 0.62));
    });
    g.add(box(2.38, 0.12, 1.58, gold, 0, 1.12, 0.06));
    // Glowing amber glass double entrance doors
    g.add(box(0.76, 0.72, 0.06, warmAmber, 0, 0.48, 0.54));
    g.add(box(0.04, 0.72, 0.08, gold, 0, 0.48, 0.55));
    // Red VIP carpet + 6 brass stanchions with velvet ropes
    g.add(box(0.72, 0.03, 0.92, new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.88 }), 0, 0.13, 0.72));
    [-0.38, 0.38].forEach((sx) => {
      [0.64, 0.88, 1.12].forEach((sz) => {
        g.add(cyl(0.02, 0.025, 0.22, 8, gold, sx, 0.24, sz));
        g.add(new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), gold).translateX(sx).translateY(0.36).translateZ(sz));
      });
      g.add(box(0.02, 0.025, 0.48, new THREE.MeshStandardMaterial({ color: 0x7f1d1d }), sx, 0.3, 0.88));
    });

    // Rooftop VIP Lounge Terrace (white sofas, glowing bar, glass railing, palms)
    const railMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.45, roughness: 0.1 });
    g.add(box(2.26, 0.22, 0.03, railMat, 0, 1.29, 0.76));
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 });
    g.add(box(0.55, 0.16, 0.24, sofaMat, -0.68, 1.26, 0.2));
    g.add(box(0.55, 0.16, 0.24, sofaMat, 0.68, 1.26, 0.2));
    g.add(box(0.42, 0.22, 0.22, warmAmber, 0, 1.29, -0.35)); // rooftop VIP bar
    g.add(createPalmTree(0.45).translateX(-0.98).translateY(1.18).translateZ(-0.45));
    g.add(createPalmTree(0.45).translateX(0.98).translateY(1.18).translateZ(-0.45));

    // Double-sided Glowing VIP Marquee
    const signTex = createSignTexture('★ PRIVÉ ★', '#120d1d', '#fde047', '#f59e0b', 'ESTACIÓN VIP 1/3');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xfde047, emissiveMap: signTex, emissiveIntensity: 0.6 });
    nightEmissives.push({ mat: signMat, day: 0.45, night: 2.0 });
    g.add(box(1.75, 0.46, 0.1, signMat, 0, 1.54, 0.68));

    // Parked luxury coupe
    const vipCar = createMiniCar(0x18181b, nightEmissives);
    vipCar.position.set(0.95, 0.12, 0.85);
    vipCar.rotation.y = -0.35;
    g.add(vipCar);

    // Sweeping Golden Volumetric Spotlights
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.14, depthWrite: false, blending: THREE.AdditiveBlending });
    const b1 = new THREE.Mesh(new THREE.ConeGeometry(0.46, 2.8, 14, 1, true), beamMat);
    b1.position.set(-0.8, 2.5, -0.1);
    const b2 = new THREE.Mesh(new THREE.ConeGeometry(0.46, 2.8, 14, 1, true), beamMat);
    b2.position.set(0.8, 2.5, -0.1);
    g.add(b1, b2);

    animatedCallbacks.push((time, isNight) => {
      beamMat.opacity = isNight ? 0.25 : 0.06;
      b1.rotation.z = Math.sin(time * 1.5) * 0.44;
      b2.rotation.z = -Math.sin(time * 1.5 + 1.1) * 0.44;
    });

    mountOutsideTile(5, g, 1.85);
  }

  // ------------------------------------------------------------------
  // 3. ESTACIÓN 2/3: LA B3 (Tile 15) — Mega Club with Truss Gantry & 4 Sweeping Lasers
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const clubDark = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.42 });
    const neonCyan = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.75 });
    const neonPink = new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xec4899, emissiveIntensity: 0.75 });
    const neonViolet = new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x9333ea, emissiveIntensity: 0.75 });
    nightEmissives.push({ mat: neonCyan, day: 0.65, night: 2.5 });
    nightEmissives.push({ mat: neonPink, day: 0.65, night: 2.5 });
    nightEmissives.push({ mat: neonViolet, day: 0.65, night: 2.4 });

    g.add(box(2.75, 0.1, 1.9, cobbleMat, 0, 0.05, 0.1));
    // Main hangar + side VIP hall + cantilevered entrance awning
    g.add(box(2.45, 0.96, 1.25, clubDark, 0, 0.58, -0.15));
    g.add(box(1.15, 1.32, 0.88, clubDark, -0.58, 0.76, -0.22));
    g.add(box(1.3, 0.1, 0.62, clubDark, 0.35, 0.68, 0.62));
    g.add(box(1.34, 0.04, 0.65, neonCyan, 0.35, 0.74, 0.62));

    // Pulsing vertical equalizer LED bars across facade
    const eqBars = [];
    for (let i = 0; i < 7; i++) {
      const mat = i % 3 === 0 ? neonCyan : i % 3 === 1 ? neonPink : neonViolet;
      const bar = box(0.08, 0.52, 0.05, mat, -0.98 + i * 0.18, 0.55, 0.49);
      g.add(bar);
      eqBars.push(bar);
    }

    // Horizontal wrap neon trim
    g.add(box(2.5, 0.055, 1.3, neonPink, 0, 1.04, -0.15));
    g.add(box(2.5, 0.045, 1.3, neonCyan, 0, 0.25, -0.15));

    // Rooftop Lighting Truss Gantry
    g.add(cyl(0.035, 0.035, 0.72, 6, chromeMat, -0.95, 1.4, -0.15));
    g.add(cyl(0.035, 0.035, 0.72, 6, chromeMat, 0.95, 1.4, -0.15));
    g.add(box(2.02, 0.07, 0.07, chromeMat, 0, 1.74, -0.15));

    // Giant Glowing B3 Monolith Sign
    const signTex = createSignTexture('LA B3 CLUB', '#080c1a', '#22d3ee', '#ec4899', 'ESTACIÓN 2/3 · DOS HERMANAS');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0x67e8f9, emissiveMap: signTex, emissiveIntensity: 0.65 });
    nightEmissives.push({ mat: signMat, day: 0.5, night: 2.2 });
    g.add(box(1.9, 0.5, 0.1, signMat, 0.15, 1.46, 0.44));

    // Parked sports cars outside La B3
    const c1 = createMiniCar(0xef4444, nightEmissives);
    c1.position.set(-0.92, 0.1, 0.8); c1.rotation.y = 0.25; g.add(c1);
    const c2 = createMiniCar(0x38bdf8, nightEmissives);
    c2.position.set(1.02, 0.1, 0.82); c2.rotation.y = -0.4; g.add(c2);

    // 4 Sweeping RGB Laser Cones from Truss
    const laserColors = [0x22d3ee, 0xec4899, 0xa855f7, 0x22d3ee];
    const lasers = laserColors.map((col, idx) => {
      const lm = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.15, depthWrite: false, blending: THREE.AdditiveBlending });
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 3.0, 12, 1, true), lm);
      cone.position.set(-0.75 + idx * 0.5, 2.55, -0.15);
      g.add(cone);
      return { cone, lm, idx };
    });

    animatedCallbacks.push((time, isNight) => {
      const beat = 0.75 + Math.abs(Math.sin(time * 6.5)) * 0.35;
      eqBars.forEach((b, i) => {
        b.scale.y = 0.4 + Math.abs(Math.sin(time * 7 + i * 0.9)) * 0.95;
      });
      lasers.forEach(({ cone, lm, idx }) => {
        lm.opacity = (isNight ? 0.27 : 0.07) * beat;
        cone.rotation.z = Math.sin(time * 2.2 + idx * 1.4) * 0.52;
        cone.rotation.x = Math.cos(time * 1.6 + idx) * 0.26;
      });
    });

    mountOutsideTile(15, g, 1.88);
  }

  // ------------------------------------------------------------------
  // 4. ESTACIÓN 3/3: CLUB KRISTAL (Tile 25) — Faceted Crystal Dome + Dancefloor + Mirror Ball
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, metalness: 0.6, roughness: 0.22 });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xbaf2ff, emissive: 0x6366f1, emissiveIntensity: 0.4,
      metalness: 0.78, roughness: 0.06, transparent: true, opacity: 0.72
    });
    const floorGlowMat = new THREE.MeshStandardMaterial({
      color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 0.95, roughness: 0.15
    });
    nightEmissives.push({ mat: crystalMat, day: 0.32, night: 1.5 });
    nightEmissives.push({ mat: floorGlowMat, day: 0.6, night: 2.6 });

    // Multi-tiered octagonal marble & chrome terrace
    g.add(cyl(1.38, 1.48, 0.18, 8, baseMat, 0, 0.09, 0));
    g.add(cyl(1.18, 1.24, 0.22, 8, chromeMat, 0, 0.28, 0));
    // Illuminated dancefloor visible through crystal dome!
    g.add(cyl(0.95, 0.95, 0.06, 16, floorGlowMat, 0, 0.42, 0));

    // Ring of 8 vertical glowing crystal prism fins
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const fin = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 0.22), crystalMat));
      fin.position.set(Math.cos(a) * 1.08, 0.78, Math.sin(a) * 1.08);
      fin.rotation.y = -a;
      g.add(fin);
    }

    // Faceted Geodesic Crystal Dome
    const dome = shadow(new THREE.Mesh(new THREE.IcosahedronGeometry(0.92, 1), crystalMat));
    dome.scale.set(1.08, 0.86, 1.02);
    dome.position.set(0, 1.05, 0);
    g.add(dome);

    // Chrome Halo Arch + Spinning Multi-Faceted Disco Ball
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 8, 28, Math.PI), chromeMat);
    halo.position.set(0, 1.72, 0);
    g.add(halo);
    const disco = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.27, 1),
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.98, roughness: 0.05, emissive: 0xd8b4fe, emissiveIntensity: 0.45 })
    );
    disco.position.set(0, 1.98, 0);
    g.add(disco);

    // Sign
    const signTex = createSignTexture('CLUB KRISTAL', '#1e1b4b', '#e0e7ff', '#c084fc', 'ESTACIÓN 3/3 · VIP');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xc084fc, emissiveMap: signTex, emissiveIntensity: 0.6 });
    nightEmissives.push({ mat: signMat, day: 0.45, night: 2.0 });
    g.add(box(1.75, 0.44, 0.09, signMat, 0, 0.72, 1.15));

    animatedCallbacks.push((time) => {
      disco.rotation.y = time * 2.4;
      disco.rotation.x = Math.sin(time * 1.1) * 0.25;
      dome.rotation.y = time * 0.22;
    });

    mountOutsideTile(25, g, 1.85);
  }

  // ------------------------------------------------------------------
  // 5. AYUNTAMIENTO / PLAZA DE LA CONSTITUCIÓN (Tile 0 — SALIDA)
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    g.add(box(3.1, 0.1, 2.5, cobbleMat, 0, 0.05, 0));
    // Civic Palace Main Body
    g.add(box(2.55, 1.05, 1.1, stuccoMat, 0, 0.62, -0.45));
    g.add(box(2.64, 0.12, 1.18, warmOchreMat, 0, 1.16, -0.45));
    const roof = shadow(new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.42, 4), roofTileMat));
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.1, 1, 0.52);
    roof.position.set(0, 1.42, -0.45);
    g.add(roof);

    // 5 Ground-Floor Recessed Arches & Upper Wrought-Iron Juliette Balconies
    for (let i = -2; i <= 2; i++) {
      const bx = i * 0.46;
      // Dark arch bay + stone pillar
      g.add(box(0.28, 0.42, 0.08, glassWindowMat, bx, 0.34, 0.1));
      g.add(box(0.1, 0.48, 0.12, warmOchreMat, bx + 0.23, 0.36, 0.11));
      // Upper balcony + iron railing
      g.add(box(0.26, 0.34, 0.06, glassWindowMat, bx, 0.85, 0.1));
      g.add(box(0.36, 0.04, 0.14, stuccoMat, bx, 0.66, 0.15));
      g.add(box(0.34, 0.12, 0.02, darkMetal, bx, 0.74, 0.21));
    }

    // Central Clock Tower + Bell Cupola (Espadaña)
    g.add(box(0.76, 0.95, 0.74, stuccoMat, 0, 1.62, -0.45));
    g.add(box(0.84, 0.09, 0.82, warmOchreMat, 0, 2.1, -0.45));
    const spire = shadow(new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.48, 4), roofTileMat));
    spire.rotation.y = Math.PI / 4;
    spire.position.set(0, 2.38, -0.45);
    g.add(spire);
    // Glowing Clock Face
    const clockMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef08a, emissiveIntensity: 0.45 });
    nightEmissives.push({ mat: clockMat, day: 0.3, night: 1.8 });
    const clock = new THREE.Mesh(new THREE.CircleGeometry(0.22, 18), clockMat);
    clock.position.set(0, 1.72, -0.07);
    g.add(clock);
    // Clock hands
    g.add(box(0.025, 0.14, 0.02, darkMetal, 0, 1.78, -0.055));
    g.add(box(0.11, 0.025, 0.02, darkMetal, 0.05, 1.72, -0.055));

    // Plaza Forecourt Fountain + Flags + Benches + Orange Trees
    g.add(cyl(0.38, 0.44, 0.18, 16, stuccoMat, 0, 0.19, 0.72));
    g.add(cyl(0.3, 0.3, 0.06, 16, new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.1 }), 0, 0.27, 0.72));
    g.add(createFlag(0xdc2626, -0.95, 0.1, 0.85, animatedCallbacks));
    g.add(createFlag(0x16a34a, 0.95, 0.1, 0.85, animatedCallbacks));
    g.add(createBench(-0.62, 0.1, 0.78, 0.4));
    g.add(createBench(0.62, 0.1, 0.78, -0.4));
    g.add(createOrangeTree(0.65).translateX(-1.25).translateZ(0.6));
    g.add(createOrangeTree(0.65).translateX(1.25).translateZ(0.6));

    const t0 = getTileTransform(0);
    const holder = new THREE.Group();
    holder.position.set(t0.x + 2.15, t0.y, t0.z + 2.15);
    holder.rotation.y = -Math.PI * 0.75;
    holder.add(g);
    landmarksGroup.add(holder);
  }

  // ------------------------------------------------------------------
  // 6. PARQUE DE LA ALQUERÍA (Tile 20 — PARKING GRATUITO)
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    // Lush park lawn + gravel walkway cross
    g.add(box(3.2, 0.1, 2.6, new THREE.MeshStandardMaterial({ color: 0x3f7a26, roughness: 0.95 }), 0, 0.05, 0));
    g.add(box(2.9, 0.02, 0.36, new THREE.MeshStandardMaterial({ color: 0xd6c7a9, roughness: 0.92 }), 0, 0.11, 0.35));
    g.add(box(0.36, 0.02, 2.3, new THREE.MeshStandardMaterial({ color: 0xd6c7a9, roughness: 0.92 }), 0.6, 0.11, 0));

    // Palacio / Casa de la Cultura de la Alquería (ochre & white historic pavilion)
    g.add(box(1.5, 0.82, 0.95, warmOchreMat, -0.58, 0.51, -0.52));
    g.add(box(1.58, 0.1, 1.02, stuccoMat, -0.58, 0.94, -0.52));
    const r = shadow(new THREE.Mesh(new THREE.ConeGeometry(1.12, 0.4, 4), roofTileMat));
    r.rotation.y = Math.PI / 4;
    r.scale.set(1.12, 1, 0.74);
    r.position.set(-0.58, 1.18, -0.52);
    g.add(r);
    for (let x = -1.05; x <= -0.1; x += 0.3) {
      g.add(box(0.18, 0.34, 0.05, glassWindowMat, x, 0.34, -0.04));
      g.add(box(0.18, 0.24, 0.05, glassWindowMat, x, 0.72, -0.04));
    }

    // Two-Tier Andalusian Fountain with Animated Water Arcs
    g.add(cyl(0.55, 0.62, 0.2, 18, stuccoMat, 0.65, 0.2, 0.35));
    const waterMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.08, metalness: 0.3, emissive: 0x0284c7, emissiveIntensity: 0.25 });
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 18), waterMat);
    water.position.set(0.65, 0.29, 0.35);
    g.add(water);
    g.add(cyl(0.12, 0.18, 0.32, 10, stuccoMat, 0.65, 0.42, 0.35));
    g.add(cyl(0.24, 0.14, 0.09, 14, stuccoMat, 0.65, 0.56, 0.35));
    const jet = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.52, 10),
      new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.8 }));
    jet.position.set(0.65, 0.78, 0.35);
    g.add(jet);

    // Park Gazebo + Trees + Benches + Park Lamps
    g.add(createOrangeTree(0.95).translateX(-1.2).translateZ(0.75));
    g.add(createCypress(1.05).translateX(1.22).translateZ(-0.82));
    g.add(createCypress(0.88).translateX(0.96).translateZ(-0.96));
    g.add(createOrangeTree(0.82).translateX(0.15).translateZ(-0.88));
    g.add(createPalmTree(0.85).translateX(-0.45).translateZ(0.82));
    g.add(createBench(-0.08, 0.11, 0.62, Math.PI));
    g.add(createStreetLamp(lampBulbMat, 0.85).translateX(1.28).translateY(0.1).translateZ(0.85));

    animatedCallbacks.push((time) => {
      jet.scale.y = 0.82 + Math.sin(time * 7.5) * 0.22;
      water.position.y = 0.29 + Math.sin(time * 4) * 0.014;
    });

    const t20 = getTileTransform(20);
    const holder = new THREE.Group();
    holder.position.set(t20.x - 2.15, t20.y, t20.z - 2.15);
    holder.rotation.y = Math.PI * 0.25;
    holder.add(g);
    landmarksGroup.add(holder);
  }

  // ------------------------------------------------------------------
  // 7. ¡AL GONZALO NAZARENO! (Tile 30) — Patrol Checkpoint + Gate + Sirens
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    g.add(box(1.9, 0.1, 1.7, cobbleMat, 0, 0.05, 0));
    g.add(box(0.95, 0.72, 0.72, stuccoMat, -0.25, 0.46, -0.22));
    g.add(box(1.02, 0.1, 0.8, new THREE.MeshStandardMaterial({ color: 0x1e3a8a }), -0.25, 0.86, -0.22));
    g.add(box(0.55, 0.28, 0.05, glassWindowMat, -0.25, 0.52, 0.15));
    // Patrol car parked beside checkpoint
    const patrol = createMiniCar(0xf8fafc, nightEmissives);
    patrol.position.set(0.52, 0.1, 0.25); patrol.rotation.y = -0.35; g.add(patrol);

    const redLight = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.8 }));
    redLight.position.set(-0.46, 0.98, -0.22);
    const blueLight = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.8 }));
    blueLight.position.set(-0.04, 0.98, -0.22);
    g.add(redLight, blueLight);

    animatedCallbacks.push((time) => {
      const alt = Math.sin(time * 9.5) > 0;
      redLight.material.emissiveIntensity = alt ? 3.2 : 0.2;
      blueLight.material.emissiveIntensity = alt ? 0.2 : 3.2;
    });

    const t30 = getTileTransform(30);
    const holder = new THREE.Group();
    holder.position.set(t30.x + 1.85, t30.y, t30.z - 1.85);
    holder.rotation.y = -Math.PI * 0.25;
    holder.add(g);
    landmarksGroup.add(holder);
  }

  // ------------------------------------------------------------------
  // 8. RECINTO FERIAL VISTAZUL (Tile 24) — Triple-Arch Portada + Casetas + 10-Gondola Noria!
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const portadaRed = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.55 });
    const bulbGold = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.65 });
    nightEmissives.push({ mat: bulbGold, day: 0.45, night: 2.2 });

    // Portada de Feria with 3 Pillars & Ornate Crest
    [-0.78, -0.28, 0.28, 0.78].forEach((px) => {
      g.add(box(0.18, 1.05, 0.2, portadaRed, px, 0.52, 0.35));
      g.add(box(0.22, 0.08, 0.24, stuccoMat, px, 1.06, 0.35));
    });
    g.add(box(1.85, 0.26, 0.24, bulbGold, 0, 1.18, 0.35));
    g.add(box(0.82, 0.32, 0.22, portadaRed, 0, 1.44, 0.35));
    // Two striped Feria Casetas flanking the Portada
    const casetaGreen = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.7 });
    g.add(box(0.55, 0.48, 0.55, stuccoMat, -1.08, 0.24, -0.05));
    g.add(new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.26, 4), casetaGreen).rotateY(Math.PI / 4).translateX(-1.08).translateY(0.6).translateZ(-0.05));
    g.add(box(0.55, 0.48, 0.55, stuccoMat, 1.08, 0.24, -0.05));
    g.add(new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.26, 4), portadaRed).rotateY(Math.PI / 4).translateX(1.08).translateY(0.6).translateZ(-0.05));

    // Detailed Rotating 3D Noria (Double Rim + 10 Upright Swinging Gondolas!)
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0, 1.38, -0.45);
    wheelGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.035, 8, 32), bulbGold).translateZ(0.08));
    wheelGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.035, 8, 32), bulbGold).translateZ(-0.08));
    wheelGroup.add(cyl(0.14, 0.14, 0.26, 12, portadaRed, 0, 0, 0).rotateX(Math.PI / 2));

    const gondolas = [];
    const podCols = [0xef4444, 0x22c55e, 0x3b82f6, 0xf59e0b, 0xec4899, 0x06b6d4, 0xa855f7, 0x84cc16, 0xf97316, 0xfacc15];
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.72, 6), chromeMat);
      spoke.rotation.z = ang;
      wheelGroup.add(spoke);
      const pod = new THREE.Group();
      pod.position.set(Math.cos(ang) * 0.86, Math.sin(ang) * 0.86, 0);
      pod.add(box(0.15, 0.16, 0.16, new THREE.MeshStandardMaterial({ color: podCols[i], emissive: podCols[i], emissiveIntensity: 0.35 }), 0, -0.06, 0));
      wheelGroup.add(pod);
      gondolas.push(pod);
    }
    g.add(wheelGroup);
    // Steel A-Frame supports
    [-0.28, 0.28].forEach((ax) => {
      const leg = cyl(0.03, 0.045, 1.45, 6, darkMetal, ax, 0.72, -0.45);
      leg.rotation.z = ax < 0 ? -0.18 : 0.18;
      g.add(leg);
    });

    animatedCallbacks.push((time) => {
      const rot = time * 0.55;
      wheelGroup.rotation.z = rot;
      // Keep every gondola upright as the Ferris wheel spins!
      gondolas.forEach(p => { p.rotation.z = -rot; });
    });

    mountOutsideTile(24, g, 1.65);
  }

  // ------------------------------------------------------------------
  // 9. ROMERÍA DE VALME (Tile 35) — Floral Carreta de Papel Rizado
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.82 });
    const whiteFlower = new THREE.MeshStandardMaterial({ color: 0xfff5f5, roughness: 0.65 });
    const pinkFlower = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.22 });
    const goldFlower = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.25 });
    nightEmissives.push({ mat: pinkFlower, day: 0.15, night: 0.9 });
    nightEmissives.push({ mat: goldFlower, day: 0.2, night: 1.1 });

    g.add(box(1.3, 0.15, 0.72, wood, 0, 0.3, 0));
    const wGeo = new THREE.TorusGeometry(0.22, 0.04, 8, 16);
    [[-0.44, 0.38], [0.44, 0.38], [-0.44, -0.38], [0.44, -0.38]].forEach(([wx, wz]) => {
      const w = shadow(new THREE.Mesh(wGeo, wood));
      w.position.set(wx, 0.24, wz);
      g.add(w);
    });
    // Sculpted arched blossom canopy with layered flower clusters
    const canopy = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.24, 14, 1, false, 0, Math.PI), whiteFlower));
    canopy.rotation.z = Math.PI / 2;
    canopy.position.set(0, 0.75, 0);
    g.add(canopy);
    for (let x = -0.52; x <= 0.52; x += 0.18) {
      g.add(new THREE.Mesh(new THREE.DodecahedronGeometry(0.095, 0), x % 0.36 === 0 ? pinkFlower : goldFlower).translateX(x).translateY(1.16));
      g.add(new THREE.Mesh(new THREE.DodecahedronGeometry(0.08, 0), pinkFlower).translateX(x).translateY(0.86).translateZ(0.39));
      g.add(new THREE.Mesh(new THREE.DodecahedronGeometry(0.08, 0), pinkFlower).translateX(x).translateY(0.86).translateZ(-0.39));
    }
    mountOutsideTile(35, g, 1.48);
  }

  // ------------------------------------------------------------------
  // 10. GRAN HIPÓDROMO DE ANDALUCÍA (Tile 29) — Grandstand + Animated Galloping Horses!
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    // Green turf track + white oval rail fence
    g.add(box(1.95, 0.1, 1.35, new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.92 }), 0, 0.05, 0));
    const rail = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.025, 6, 24), stuccoMat);
    rail.rotation.x = Math.PI / 2;
    rail.scale.set(1.65, 0.9, 1);
    rail.position.set(0, 0.16, 0.16);
    g.add(rail);

    // Tiered Grandstand + Swooping Tensile Roof on Masts
    g.add(box(1.55, 0.55, 0.48, stuccoMat, 0, 0.36, -0.45));
    g.add(box(1.45, 0.12, 0.18, new THREE.MeshStandardMaterial({ color: 0x2563eb }), 0, 0.25, -0.18));
    g.add(box(1.45, 0.12, 0.18, new THREE.MeshStandardMaterial({ color: 0xdc2626 }), 0, 0.42, -0.28));
    const canopy = box(1.7, 0.06, 0.72, new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 }), 0, 0.88, -0.25);
    canopy.rotation.x = -0.22;
    g.add(canopy);
    [-0.65, 0, 0.65].forEach(mx => g.add(cyl(0.025, 0.03, 0.82, 6, chromeMat, mx, 0.55, -0.58)));

    // 3 Tiny Animated Racehorses galloping around the turf!
    const horseCols = [0x78350f, 0x1c1917, 0xb45309];
    const horses = horseCols.map((col, idx) => {
      const h = new THREE.Group();
      const hm = new THREE.MeshStandardMaterial({ color: col, roughness: 0.7 });
      h.add(box(0.07, 0.07, 0.16, hm, 0, 0.1, 0));
      h.add(box(0.05, 0.08, 0.05, hm, 0, 0.16, 0.07));
      // Jockey silk dot
      h.add(box(0.055, 0.06, 0.055, new THREE.MeshStandardMaterial({ color: idx === 0 ? 0xef4444 : idx === 1 ? 0x38bdf8 : 0xfacc15 }), 0, 0.17, -0.01));
      g.add(h);
      return { h, phase: idx * 2.1, r: 0.46 + idx * 0.07 };
    });

    animatedCallbacks.push((time) => {
      horses.forEach(({ h, phase, r }) => {
        const a = time * 1.45 + phase;
        const hx = Math.cos(a) * r * 1.55;
        const hz = 0.16 + Math.sin(a) * r * 0.85;
        h.position.set(hx, 0.1 + Math.abs(Math.sin(time * 12 + phase)) * 0.045, hz);
        h.rotation.y = -a;
      });
    });

    mountOutsideTile(29, g, 1.55);
  }

  // ------------------------------------------------------------------
  // 11. WAY DOS HERMANAS (27), SEVILLA FACTORY (26), ENTRENÚCLEOS (34), MONTEQUINTO (37), CONDEQUINTO (39)
  // ------------------------------------------------------------------
  // WAY Dos Hermanas + Sevilla Factory
  {
    const gWay = new THREE.Group();
    gWay.add(box(1.85, 0.08, 1.2, cobbleMat, 0, 0.04, 0));
    gWay.add(box(1.6, 0.68, 0.82, stuccoMat, 0, 0.42, -0.15));
    gWay.add(box(1.38, 0.42, 0.06, glassDayMat, 0, 0.34, 0.27));
    // Timber pergola slats
    for (let x = -0.68; x <= 0.68; x += 0.22) {
      gWay.add(box(0.06, 0.05, 0.55, new THREE.MeshStandardMaterial({ color: 0x92400e }), x, 0.72, 0.25));
    }
    const wayTex = createSignTexture('WAY DOS HERMANAS', '#0f172a', '#38bdf8', '#f59e0b');
    const waySign = new THREE.MeshStandardMaterial({ map: wayTex, emissive: 0x38bdf8, emissiveMap: wayTex, emissiveIntensity: 0.4 });
    nightEmissives.push({ mat: waySign, day: 0.3, night: 1.6 });
    gWay.add(box(1.45, 0.32, 0.08, waySign, 0, 0.96, 0.22));
    const c = createMiniCar(0x22c55e, nightEmissives);
    c.position.set(0.55, 0.08, 0.42); c.rotation.y = Math.PI / 2; gWay.add(c);
    mountOutsideTile(27, gWay, 1.52);

    const gFac = new THREE.Group();
    gFac.add(box(1.5, 0.62, 0.85, brickMat, 0, 0.31, 0));
    gFac.add(box(1.2, 0.35, 0.05, glassWindowMat, 0, 0.26, 0.43));
    const facTex = createSignTexture('SEVILLA FACTORY', '#7f1d1d', '#fef08a', '#f59e0b');
    const facSign = new THREE.MeshStandardMaterial({ map: facTex, emissive: 0xfde047, emissiveMap: facTex, emissiveIntensity: 0.35 });
    nightEmissives.push({ mat: facSign, day: 0.3, night: 1.4 });
    gFac.add(box(1.3, 0.28, 0.07, facSign, 0, 0.78, 0.35));
    mountOutsideTile(26, gFac, 1.42);
  }

  // Entrenúcleos (Modern Twin Glass Towers with Cantilevered White Terraces)
  {
    const g = new THREE.Group();
    g.add(box(1.75, 0.08, 1.2, new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.9 }), 0, 0.04, 0));
    // Tower A
    g.add(box(0.72, 1.75, 0.68, glassDayMat, -0.38, 0.92, -0.05));
    [0.45, 0.82, 1.19, 1.56, 1.82].forEach((ly) => {
      g.add(box(0.84, 0.07, 0.8, stuccoMat, -0.38, ly, -0.05));
    });
    // Tower B
    g.add(box(0.64, 1.32, 0.64, glassDayMat, 0.42, 0.7, 0.06));
    [0.42, 0.76, 1.1, 1.38].forEach((ly) => {
      g.add(box(0.74, 0.07, 0.74, stuccoMat, 0.42, ly, 0.06));
    });
    mountOutsideTile(34, g, 1.5);
  }

  // Montequinto (Modern Block + Metro Sevilla/Montequinto Entrance Canopy!)
  {
    const g = new THREE.Group();
    g.add(box(1.4, 0.92, 0.75, stuccoMat, -0.18, 0.46, -0.1));
    g.add(box(1.44, 0.1, 0.78, warmOchreMat, -0.18, 0.96, -0.1));
    g.add(box(1.1, 0.56, 0.05, glassWindowMat, -0.18, 0.52, 0.28));
    // Green Metro Canopy + "M" Pylon
    g.add(box(0.55, 0.06, 0.45, new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.3 }), 0.62, 0.44, 0.2));
    g.add(cyl(0.025, 0.025, 0.44, 6, chromeMat, 0.42, 0.22, 0.2));
    g.add(cyl(0.025, 0.025, 0.44, 6, chromeMat, 0.82, 0.22, 0.2));
    mountOutsideTile(37, g, 1.48);
  }

  // Condequinto (L-Shaped Luxury Andalusian Villa + Shimmering Pool + Loungers + Car)
  {
    const g = new THREE.Group();
    g.add(box(2.05, 0.09, 1.42, new THREE.MeshStandardMaterial({ color: 0x3f8f29, roughness: 0.9 }), 0, 0.045, 0));
    // L-shaped Villa
    g.add(box(1.15, 0.68, 0.65, stuccoMat, -0.35, 0.42, -0.3));
    g.add(box(0.55, 0.56, 0.62, stuccoMat, -0.65, 0.36, 0.28));
    const r1 = shadow(new THREE.Mesh(new THREE.ConeGeometry(0.88, 0.34, 4), roofTileMat));
    r1.rotation.y = Math.PI / 4; r1.scale.set(1.08, 1, 0.65); r1.position.set(-0.35, 0.92, -0.3); g.add(r1);
    g.add(box(0.6, 0.28, 0.05, glassWindowMat, -0.35, 0.42, 0.03));

    // Glowing Turquoise Infinity Pool + Sun Loungers + Parasol
    const poolMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.45, roughness: 0.08, metalness: 0.25 });
    nightEmissives.push({ mat: poolMat, day: 0.35, night: 1.4 });
    const pool = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.07, 0.82), poolMat);
    pool.position.set(0.42, 0.09, 0.14);
    g.add(pool);
    g.add(box(0.24, 0.05, 0.1, stuccoMat, -0.1, 0.11, 0.45));
    g.add(cyl(0.015, 0.015, 0.32, 6, chromeMat, -0.1, 0.26, 0.45));
    g.add(new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.09, 8), new THREE.MeshStandardMaterial({ color: 0xfef3c7 })).translateX(-0.1).translateY(0.43).translateZ(0.45));
    g.add(createCypress(0.65).translateX(0.88).translateZ(-0.48));
    g.add(createPalmTree(0.62).translateX(-0.88).translateZ(0.5));
    mountOutsideTile(39, g, 1.62);
  }

  // La Almona (14) & Plaza del Arenal (16)
  {
    const gAlm = new THREE.Group();
    gAlm.add(box(1.5, 0.72, 0.82, brickMat, 0, 0.36, 0));
    gAlm.add(box(1.56, 0.09, 0.88, stuccoMat, 0, 0.76, 0));
    for (let x = -0.48; x <= 0.48; x += 0.32) gAlm.add(box(0.2, 0.38, 0.05, glassWindowMat, x, 0.26, 0.42));
    mountOutsideTile(14, gAlm, 1.42);

    const gAre = new THREE.Group();
    gAre.add(box(1.55, 0.08, 1.15, cobbleMat, 0, 0.04, 0));
    // Plaza del Arenal kiosk + palm + cafe tables
    gAre.add(cyl(0.32, 0.35, 0.48, 8, stuccoMat, 0, 0.3, 0));
    gAre.add(new THREE.Mesh(new THREE.ConeGeometry(0.44, 0.26, 8), new THREE.MeshStandardMaterial({ color: 0x15803d })).translateY(0.66));
    gAre.add(createPalmTree(0.75).translateX(-0.58).translateZ(-0.25));
    gAre.add(createPalmTree(0.7).translateX(0.58).translateZ(-0.25));
    mountOutsideTile(16, gAre, 1.42);
  }

  // Utilities: Luz Nazarena (12) & Agua Emasesa (28)
  {
    const gLuz = new THREE.Group();
    gLuz.add(box(0.9, 0.42, 0.7, new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.7 }), 0, 0.21, 0));
    gLuz.add(cyl(0.05, 0.12, 1.45, 6, darkMetal, 0, 0.74, 0));
    gLuz.add(box(0.8, 0.06, 0.06, darkMetal, 0, 1.22, 0));
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 1.4 }));
    bulb.position.set(0, 1.54, 0);
    gLuz.add(bulb);
    nightEmissives.push({ mat: bulb.material, day: 0.65, night: 2.8 });
    mountOutsideTile(12, gLuz, 1.38);

    const gAgua = new THREE.Group();
    gAgua.add(cyl(0.06, 0.08, 0.78, 6, darkMetal, -0.22, 0.39, -0.22));
    gAgua.add(cyl(0.06, 0.08, 0.78, 6, darkMetal, 0.22, 0.39, -0.22));
    gAgua.add(cyl(0.06, 0.08, 0.78, 6, darkMetal, 0, 0.39, 0.24));
    gAgua.add(cyl(0.46, 0.42, 0.56, 16, new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.32 }), 0, 0.98, 0));
    gAgua.add(new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.26, 16), darkMetal).translateY(1.38));
    mountOutsideTile(28, gAgua, 1.38);
  }

  // Detailed Andalusian Casas de Pueblo along every remaining street!
  const barrioTiles = [1, 3, 6, 8, 9, 11, 13, 18, 19, 21, 23, 31, 32];
  barrioTiles.forEach((id, idx) => {
    const g = new THREE.Group();
    const h = 0.56 + (idx % 3) * 0.16;
    const w = 0.82 + (idx % 2) * 0.14;
    g.add(box(w, h, 0.62, idx % 3 === 0 ? warmOchreMat : stuccoMat, 0, h / 2, 0));
    const roof = shadow(new THREE.Mesh(new THREE.ConeGeometry(w * 0.74, 0.28, 4), roofTileMat));
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.05, 1, 0.78);
    roof.position.set(0, h + 0.14, 0);
    g.add(roof);
    // Wooden door + lit window + tiny iron balcony + red flowerpot
    g.add(box(0.16, 0.28, 0.04, new THREE.MeshStandardMaterial({ color: 0x78350f }), -0.16, 0.15, 0.32));
    g.add(box(0.22, 0.22, 0.04, glassWindowMat, 0.16, h * 0.64, 0.32));
    g.add(box(0.28, 0.08, 0.08, darkMetal, 0.16, h * 0.53, 0.35));
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), new THREE.MeshStandardMaterial({ color: 0xef4444 })).translateX(0.16).translateY(h * 0.57).translateZ(0.38));
    if (idx % 2 === 0) g.add(createOrangeTree(0.55).translateX(w * 0.65).translateZ(0.15));
    mountOutsideTile(id, g, 1.38);
  });

  // ------------------------------------------------------------------
  // 12. CENTER COURTYARD: Sculpted Orange Trees, Victorian Streetlamps & 3D Card Decks
  // ------------------------------------------------------------------
  const corners = [[-3.75, -3.75], [3.75, -3.75], [-3.75, 3.75], [3.75, 3.75]];
  corners.forEach(([cx, cz]) => {
    const tree = createOrangeTree(0.92);
    tree.position.set(cx, 0.15, cz);
    landmarksGroup.add(tree);

    const lamp = createStreetLamp(lampBulbMat, 0.95);
    lamp.position.set(cx * 0.76, 0.15, cz * 0.76);
    landmarksGroup.add(lamp);
  });

  const chestDeck = box(1.2, 0.22, 0.76, new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 }), -3.15, 0.27, 2.95);
  chestDeck.rotation.y = 0.42;
  landmarksGroup.add(chestDeck);

  const chanceDeck = box(1.2, 0.22, 0.76, new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 }), 3.15, 0.27, 2.95);
  chanceDeck.rotation.y = -0.42;
  landmarksGroup.add(chanceDeck);

  // ------------------------------------------------------------------
  // 13. LIVING ANIMATED TRAFFIC: 6 Miniature Cars cruising the Ring Road!
  // ------------------------------------------------------------------
  const ringR = 9.45;
  const carColors = [0xdc2626, 0x2563eb, 0xf59e0b, 0x10b981, 0xf8fafc, 0x8b5cf6];
  const traffic = carColors.map((col, idx) => {
    const car = createMiniCar(col, nightEmissives);
    landmarksGroup.add(car);
    return { car, offset: idx / carColors.length, speed: 0.032 + (idx % 2) * 0.008 };
  });

  animatedCallbacks.push((time) => {
    traffic.forEach(({ car, offset, speed }) => {
      const u = (time * speed + offset) % 1;
      const seg = u * 4;
      let x = 0, z = 0, rotY = 0;
      if (seg < 1) {
        const f = seg;
        x = THREE.MathUtils.lerp(ringR, -ringR, f);
        z = ringR;
        rotY = -Math.PI / 2;
      } else if (seg < 2) {
        const f = seg - 1;
        x = -ringR;
        z = THREE.MathUtils.lerp(ringR, -ringR, f);
        rotY = Math.PI;
      } else if (seg < 3) {
        const f = seg - 2;
        x = THREE.MathUtils.lerp(-ringR, ringR, f);
        z = -ringR;
        rotY = Math.PI / 2;
      } else {
        const f = seg - 3;
        x = ringR;
        z = THREE.MathUtils.lerp(-ringR, ringR, f);
        rotY = 0;
      }
      car.position.set(x, 0.02, z);
      car.rotation.y = rotY;
    });
  });
}
