import * as THREE from 'three';
import {
  enableShadow,
  rbox,
  cyl,
  createArchedWall,
  createGableRoof,
  createLatheFountain,
  createLushTree,
  createContactShadow,
  optimizeStaticCity
} from './arch.js';
import {
  createSignTexture,
  createTerracottaRoofTexture,
  createStuccoTexture,
  createBrickTexture,
  createGlassBuildingTexture,
  createContactShadowTexture
} from './textures.js';

const SHARED_POLE_MAT = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
const SHARED_LAMP_IRON = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.78, roughness: 0.28 });
const SHARED_CAR_GLASS = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.12 });
const SHARED_CAR_WHEEL = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });

function createFlag(colorHex, x, y, z, animatedCallbacks) {
  const g = new THREE.Group();
  g.add(cyl(0.012, 0.015, 0.56, 6, SHARED_POLE_MAT, 0, 0.28, 0));
  const cloth = new THREE.Mesh(
    new THREE.BoxGeometry(0.19, 0.11, 0.012),
    new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.68 })
  );
  cloth.position.set(0.1, 0.49, 0);
  cloth.userData.animated = true;
  g.add(cloth);
  g.position.set(x, y, z);
  animatedCallbacks.push((time) => {
    cloth.rotation.y = Math.sin(time * 3.8 + x * 4 + z) * 0.24;
  });
  return g;
}

function createStreetLamp(lampBulbMat, scale = 1) {
  const g = new THREE.Group();
  const iron = SHARED_LAMP_IRON;
  g.add(cyl(0.032 * scale, 0.055 * scale, 0.1 * scale, 6, iron, 0, 0.05 * scale, 0));
  g.add(cyl(0.018 * scale, 0.028 * scale, 0.56 * scale, 6, iron, 0, 0.36 * scale, 0));
  g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.068 * scale, 0), lampBulbMat).translateY(0.68 * scale));
  g.add(new THREE.Mesh(new THREE.ConeGeometry(0.082 * scale, 0.055 * scale, 6), iron).translateY(0.75 * scale));
  return g;
}

function createMiniCar(bodyColor, nightEmissives) {
  const g = new THREE.Group();
  g.userData.animated = true;
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.52, roughness: 0.24 });

  g.add(rbox(0.2, 0.085, 0.38, 0.03, bodyMat, 0, 0.075, 0));
  g.add(rbox(0.17, 0.07, 0.2, 0.025, SHARED_CAR_GLASS, 0, 0.145, -0.01));
  [[-0.1, 0.11], [0.1, 0.11], [-0.1, -0.11], [0.1, -0.11]].forEach(([wx, wz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.032, 8), SHARED_CAR_WHEEL);
    w.rotation.z = Math.PI / 2;
    w.position.set(wx, 0.042, wz);
    g.add(w);
  });

  const headMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef08a, emissiveIntensity: 0.3 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.3 });
  nightEmissives.push({ mat: headMat, day: 0.15, night: 2.6 });
  nightEmissives.push({ mat: tailMat, day: 0.15, night: 2.2 });
  g.add(rbox(0.04, 0.03, 0.015, 0.005, headMat, -0.06, 0.082, 0.195));
  g.add(rbox(0.04, 0.03, 0.015, 0.005, headMat, 0.06, 0.082, 0.195));
  g.add(rbox(0.04, 0.028, 0.015, 0.005, tailMat, -0.06, 0.082, -0.195));
  g.add(rbox(0.04, 0.028, 0.015, 0.005, tailMat, 0.06, 0.082, -0.195));
  return g;
}

const SHARED_CARD_BRASS = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
const SHARED_CARD_SIDE = new THREE.MeshStandardMaterial({ color: 0xfefce8, roughness: 0.7 });

function createCardHolder(labelColorHex, x, y, z, rotY) {
  const g = new THREE.Group();
  const cardTop = new THREE.MeshStandardMaterial({ color: labelColorHex, roughness: 0.45 });

  g.add(rbox(0.76, 0.04, 0.52, 0.015, SHARED_CARD_BRASS, 0, 0.02, 0));
  for (let i = 0; i < 4; i++) {
    const card = rbox(0.66, 0.024, 0.42, 0.008, i === 3 ? cardTop : SHARED_CARD_SIDE, 0, 0.05 + i * 0.025, 0);
    card.rotation.y = (i - 1.5) * 0.03;
    g.add(card);
  }
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  return g;
}

export function buildCentralCity(scene, boardTopY, nightEmissives, animatedCallbacks) {
  const city = new THREE.Group();
  city.position.y = boardTopY;
  scene.add(city);

  const aoTex = createContactShadowTexture();
  const stuccoMat = new THREE.MeshStandardMaterial({ map: createStuccoTexture('#faf4e6', 2, 2), roughness: 0.78 });
  const creamStone = new THREE.MeshStandardMaterial({ map: createStuccoTexture('#ebe0c9', 2, 2), roughness: 0.74 });
  const ochreMat = new THREE.MeshStandardMaterial({ map: createStuccoTexture('#e6a242', 2, 2), roughness: 0.74 });
  const brickMat = new THREE.MeshStandardMaterial({ map: createBrickTexture(3, 2), roughness: 0.82 });
  const roofMat = new THREE.MeshStandardMaterial({ map: createTerracottaRoofTexture(3, 2), roughness: 0.72 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.28 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.1 });
  const glassTowerMat = new THREE.MeshStandardMaterial({ map: createGlassBuildingTexture(), metalness: 0.65, roughness: 0.12 });
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0x243447, emissive: 0xffd166, emissiveIntensity: 0.15, roughness: 0.18, metalness: 0.45
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.22, roughness: 0.06, metalness: 0.45
  });
  const lampBulbMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfbbf24, emissiveIntensity: 0.4 });

  nightEmissives.push({ mat: windowMat, day: 0.12, night: 1.65 });
  nightEmissives.push({ mat: lampBulbMat, day: 0.28, night: 2.8 });
  nightEmissives.push({ mat: waterMat, day: 0.2, night: 0.95 });

  // ==================================================================
  // 1. SW DISTRICT: IES GONZALO NAZARENO (Cárcel · x:-3.2, z:+2.45 + patio)
  // ==================================================================
  {
    const g = new THREE.Group();
    g.position.set(-3.18, 0, 2.52);
    g.add(createContactShadow(2.8, 1.5, aoTex));

    // Main 2-story stucco block + warm brick base + projecting arched portico
    g.add(rbox(2.36, 0.88, 0.82, 0.03, stuccoMat, 0, 0.44, 0));
    g.add(rbox(2.42, 0.18, 0.88, 0.02, brickMat, 0, 0.09, 0));

    // Side Wings (Detention / Jefatura U-shape embracing the painted basketball court!)
    g.add(rbox(0.56, 0.78, 0.58, 0.025, stuccoMat, -0.9, 0.39, 0.52));
    g.add(rbox(0.56, 0.78, 0.58, 0.025, stuccoMat, 0.9, 0.39, 0.52));

    // Real extruded pitched clay-tile gable roofs with overhanging eaves
    const mainRoof = createGableRoof(0.96, 2.48, 0.34, roofMat, ochreMat);
    mainRoof.rotation.y = Math.PI / 2;
    mainRoof.position.set(0, 0.87, 0);
    g.add(mainRoof);

    [-0.9, 0.9].forEach((wx) => {
      const wr = createGableRoof(0.68, 0.66, 0.24, roofMat, ochreMat);
      wr.position.set(wx, 0.77, 0.52);
      g.add(wr);
    });

    // Extruded 3-Arch Entrance Portico
    const portico = createArchedWall(0.86, 0.42, 0.16, 3, ochreMat, 0.72);
    portico.position.set(0, 0.02, 0.46);
    g.add(portico);
    g.add(rbox(0.92, 0.05, 0.22, 0.015, creamStone, 0, 0.45, 0.44));

    // Recessed Windows + Sills + Iron Detention Bars
    for (let i = -3; i <= 3; i++) {
      const wx = i * 0.29;
      g.add(rbox(0.18, 0.2, 0.03, 0.006, windowMat, wx, 0.66, 0.415));
      g.add(rbox(0.22, 0.03, 0.06, 0.006, ochreMat, wx, 0.55, 0.425));
      // Iron bars on windows
      g.add(rbox(0.016, 0.2, 0.045, 0.004, darkMetal, wx - 0.04, 0.66, 0.428));
      g.add(rbox(0.016, 0.2, 0.045, 0.004, darkMetal, wx + 0.04, 0.66, 0.428));
    }
    [-0.9, 0.9].forEach((wx) => {
      g.add(rbox(0.32, 0.22, 0.03, 0.006, windowMat, wx, 0.52, 0.815));
      for (let b = -0.1; b <= 0.1; b += 0.065) {
        g.add(rbox(0.016, 0.23, 0.045, 0.004, darkMetal, wx + b, 0.52, 0.825));
      }
    });

    // Illuminated Roof Sign: IES GONZALO NAZARENO
    const signTex = createSignTexture('IES GONZALO NAZARENO', '#7c2d12', '#fef3c7', '#fb923c', 'CÁRCEL · JEFATURA');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xffedd5, emissiveMap: signTex, emissiveIntensity: 0.35 });
    nightEmissives.push({ mat: signMat, day: 0.28, night: 1.7 });
    g.add(rbox(1.88, 0.38, 0.07, 0.015, signMat, 0, 1.32, 0.08));
    g.add(cyl(0.02, 0.02, 0.25, 6, darkMetal, -0.7, 1.05, 0.08));
    g.add(cyl(0.02, 0.02, 0.25, 6, darkMetal, 0.7, 1.05, 0.08));

    // Basketball Hoops aligned right over the painted SW court (z = +3.85 world -> +1.33 local)
    [-0.98, 0.68].forEach((hx) => {
      g.add(cyl(0.018, 0.022, 0.42, 6, darkMetal, hx, 0.21, 1.32));
      g.add(rbox(0.025, 0.16, 0.22, 0.006, creamStone, hx + (hx < 0 ? 0.05 : -0.05), 0.38, 1.32));
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.01, 6, 12), new THREE.MeshStandardMaterial({ color: 0xea580c }));
      rim.rotation.x = Math.PI / 2;
      rim.position.set(hx + (hx < 0 ? 0.1 : -0.1), 0.34, 1.32);
      g.add(rim);
    });

    // 3 Waving Flags + Cypresses
    g.add(createFlag(0xdc2626, -0.32, 0, 0.72, animatedCallbacks));
    g.add(createFlag(0x16a34a, -0.14, 0, 0.72, animatedCallbacks));
    g.add(createFlag(0x1d4ed8, 0.04, 0, 0.72, animatedCallbacks));
    g.add(createLushTree(0.58, 'cypress').translateX(-1.35).translateZ(0.8));
    g.add(createLushTree(0.52, 'orange').translateX(1.32).translateZ(1.15));

    city.add(g);
  }

  // ==================================================================
  // 2. SOUTH-CENTER: ★ PRIVÉ ★ (Estación 1/3 · x:0, z:+3.72, facing South!)
  // ==================================================================
  {
    const g = new THREE.Group();
    g.position.set(0, 0, 3.74);
    g.add(createContactShadow(2.45, 1.65, aoTex));

    const onyx = new THREE.MeshStandardMaterial({ color: 0x13111c, metalness: 0.52, roughness: 0.22 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.92, roughness: 0.14, emissive: 0x78350f, emissiveIntensity: 0.22 });
    const amberGlow = new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xf59e0b, emissiveIntensity: 0.75 });
    nightEmissives.push({ mat: gold, day: 0.18, night: 1.0 });
    nightEmissives.push({ mat: amberGlow, day: 0.45, night: 2.3 });

    // Beveled black marble terrace & club body
    g.add(rbox(2.15, 0.1, 1.48, 0.03, onyx, 0, 0.05, 0.04));
    g.add(rbox(1.92, 0.78, 1.0, 0.04, onyx, 0, 0.48, -0.14));
    // Sculpted arched entrance bay + golden fluted columns
    const archEntrance = createArchedWall(1.2, 0.66, 0.12, 3, gold, 0.72);
    archEntrance.position.set(0, 0.1, 0.42);
    g.add(archEntrance);
    g.add(rbox(0.86, 0.56, 0.05, 0.015, amberGlow, 0, 0.38, 0.36));
    g.add(rbox(2.04, 0.09, 1.24, 0.03, gold, 0, 0.89, -0.02));

    // Red VIP Carpet + Brass Stanchions
    g.add(rbox(0.56, 0.025, 0.62, 0.008, new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.88 }), 0, 0.11, 0.6));
    [-0.31, 0.31].forEach((sx) => {
      [0.52, 0.78].forEach((sz) => {
        g.add(cyl(0.015, 0.02, 0.18, 8, gold, sx, 0.19, sz));
      });
    });

    // Rooftop VIP Lounge (rounded white sofas + glowing bar + palms)
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 });
    g.add(rbox(0.46, 0.12, 0.2, 0.03, sofaMat, -0.58, 0.99, 0.06));
    g.add(rbox(0.46, 0.12, 0.2, 0.03, sofaMat, 0.58, 0.99, 0.06));
    g.add(rbox(0.36, 0.16, 0.18, 0.025, amberGlow, 0, 1.01, -0.32));
    g.add(createLushTree(0.38, 'palm').translateX(-0.82).translateY(0.93).translateZ(-0.4));
    g.add(createLushTree(0.38, 'palm').translateX(0.82).translateY(0.93).translateZ(-0.4));

    // Glowing Marquee
    const signTex = createSignTexture('★ PRIVÉ ★', '#130e20', '#fde047', '#f59e0b', 'ESTACIÓN 1/3');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xfde047, emissiveMap: signTex, emissiveIntensity: 0.55 });
    nightEmissives.push({ mat: signMat, day: 0.45, night: 2.1 });
    g.add(rbox(1.48, 0.36, 0.07, 0.015, signMat, 0, 1.24, 0.46));

    // Sweeping Golden Searchlights
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.1, depthWrite: false, blending: THREE.AdditiveBlending });
    const b1 = new THREE.Mesh(new THREE.ConeGeometry(0.34, 2.2, 10, 1, true), beamMat);
    b1.position.set(-0.65, 2.0, -0.1);
    b1.userData.animated = true;
    const b2 = new THREE.Mesh(new THREE.ConeGeometry(0.34, 2.2, 10, 1, true), beamMat);
    b2.position.set(0.65, 2.0, -0.1);
    b2.userData.animated = true;
    g.add(b1, b2);

    animatedCallbacks.push((time, isNight) => {
      beamMat.opacity = isNight ? 0.24 : 0.05;
      b1.rotation.z = Math.sin(time * 1.5) * 0.42;
      b2.rotation.z = -Math.sin(time * 1.5 + 1.1) * 0.42;
    });

    city.add(g);
  }

  // ==================================================================
  // 3. WEST-CENTER: 🎧 LA B3 (Estación 2/3 · x:-3.74, z:0, facing East!)
  // ==================================================================
  {
    const g = new THREE.Group();
    g.position.set(-3.76, 0, 0);
    g.rotation.y = Math.PI / 2;
    g.add(createContactShadow(2.4, 1.55, aoTex));

    const clubDark = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.34 });
    const neonCyan = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.85 });
    const neonPink = new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xec4899, emissiveIntensity: 0.85 });
    const neonViolet = new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x9333ea, emissiveIntensity: 0.85 });
    nightEmissives.push({ mat: neonCyan, day: 0.65, night: 2.5 });
    nightEmissives.push({ mat: neonPink, day: 0.65, night: 2.5 });
    nightEmissives.push({ mat: neonViolet, day: 0.65, night: 2.4 });

    g.add(rbox(2.1, 0.82, 1.06, 0.04, clubDark, 0, 0.41, -0.08));
    g.add(rbox(0.95, 1.12, 0.78, 0.04, clubDark, -0.5, 0.56, -0.14));
    g.add(rbox(2.16, 0.05, 1.12, 0.015, neonPink, 0, 0.82, -0.08));
    g.add(rbox(2.16, 0.045, 1.12, 0.015, neonCyan, 0, 0.16, -0.08));
    // Curved entrance awning
    g.add(rbox(1.05, 0.07, 0.44, 0.02, clubDark, 0.32, 0.56, 0.54));
    g.add(rbox(1.08, 0.03, 0.47, 0.01, neonCyan, 0.32, 0.6, 0.54));

    // Equalizer LED wall
    const eqBars = [];
    for (let i = 0; i < 6; i++) {
      const m = i % 3 === 0 ? neonCyan : i % 3 === 1 ? neonPink : neonViolet;
      const bar = rbox(0.07, 0.42, 0.04, 0.01, m, -0.82 + i * 0.16, 0.46, 0.47);
      bar.userData.animated = true;
      g.add(bar);
      eqBars.push(bar);
    }

    // Rooftop Truss & 3 Sweeping RGB Lasers
    g.add(cyl(0.025, 0.025, 0.55, 6, chromeMat, -0.78, 1.14, -0.08));
    g.add(cyl(0.025, 0.025, 0.55, 6, chromeMat, 0.78, 1.14, -0.08));
    g.add(rbox(1.64, 0.05, 0.05, 0.01, chromeMat, 0, 1.4, -0.08));

    const signTex = createSignTexture('LA B3 CLUB', '#070b18', '#22d3ee', '#ec4899', 'ESTACIÓN 2/3');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0x67e8f9, emissiveMap: signTex, emissiveIntensity: 0.65 });
    nightEmissives.push({ mat: signMat, day: 0.5, night: 2.3 });
    g.add(rbox(1.56, 0.4, 0.08, 0.015, signMat, 0.12, 1.24, 0.36));

    const lasers = [0x22d3ee, 0xec4899, 0xa855f7].map((col, idx) => {
      const lm = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.14, depthWrite: false, blending: THREE.AdditiveBlending });
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 2.4, 10, 1, true), lm);
      cone.position.set(-0.52 + idx * 0.52, 2.18, -0.08);
      cone.userData.animated = true;
      g.add(cone);
      return { cone, lm, idx };
    });

    animatedCallbacks.push((time, isNight) => {
      const beat = 0.78 + Math.abs(Math.sin(time * 6.5)) * 0.3;
      eqBars.forEach((b, i) => { b.scale.y = 0.38 + Math.abs(Math.sin(time * 7 + i * 0.9)) * 0.9; });
      lasers.forEach(({ cone, lm, idx }) => {
        lm.opacity = (isNight ? 0.27 : 0.06) * beat;
        cone.rotation.z = Math.sin(time * 2.1 + idx * 1.6) * 0.48;
        cone.rotation.x = Math.cos(time * 1.5 + idx) * 0.24;
      });
    });

    city.add(g);
  }

  // ==================================================================
  // 4. NORTH-CENTER: 💎 CLUB KRISTAL (Estación 3/3 · x:0, z:-3.74, facing South!)
  // ==================================================================
  {
    const g = new THREE.Group();
    g.position.set(0, 0, -3.76);
    g.add(createContactShadow(2.2, 2.2, aoTex));

    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, metalness: 0.65, roughness: 0.2 });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xbaf2ff, emissive: 0x6366f1, emissiveIntensity: 0.38,
      metalness: 0.82, roughness: 0.05, transparent: true, opacity: 0.68
    });
    const floorGlowMat = new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.0, roughness: 0.12 });
    nightEmissives.push({ mat: crystalMat, day: 0.3, night: 1.45 });
    nightEmissives.push({ mat: floorGlowMat, day: 0.55, night: 2.5 });

    g.add(cyl(1.04, 1.12, 0.14, 8, baseMat, 0, 0.07, 0));
    g.add(cyl(0.92, 0.96, 0.16, 8, chromeMat, 0, 0.21, 0));
    g.add(cyl(0.76, 0.76, 0.04, 14, floorGlowMat, 0, 0.31, 0));

    // 8 Glowing Vertical Crystal Fins
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const fin = enableShadow(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 0.16), crystalMat), false, false);
      fin.position.set(Math.cos(a) * 0.84, 0.62, Math.sin(a) * 0.84);
      fin.rotation.y = -a;
      g.add(fin);
    }

    const dome = enableShadow(new THREE.Mesh(new THREE.IcosahedronGeometry(0.72, 1), crystalMat), true, false);
    dome.scale.set(1.06, 0.84, 1.0);
    dome.position.set(0, 0.84, 0);
    dome.userData.animated = true;
    g.add(dome);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 6, 20, Math.PI), chromeMat);
    halo.position.set(0, 1.38, 0);
    g.add(halo);
    const disco = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.22, 1),
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1.0, roughness: 0.04, emissive: 0xd8b4fe, emissiveIntensity: 0.45 })
    );
    disco.position.set(0, 1.58, 0);
    disco.userData.animated = true;
    g.add(disco);

    const signTex = createSignTexture('CLUB KRISTAL', '#1e1b4b', '#e0e7ff', '#c084fc', 'ESTACIÓN 3/3');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xc084fc, emissiveMap: signTex, emissiveIntensity: 0.6 });
    nightEmissives.push({ mat: signMat, day: 0.45, night: 2.1 });
    g.add(rbox(1.48, 0.36, 0.07, 0.015, signMat, 0, 0.56, 0.92));

    animatedCallbacks.push((time) => {
      disco.rotation.y = time * 2.4;
      dome.rotation.y = time * 0.2;
    });

    city.add(g);
  }

  // ==================================================================
  // 5. NW DISTRICT: 🌳 PARQUE DE LA ALQUERÍA (Palacio Arqueado + Fuente Lathe)
  // ==================================================================
  {
    const g = new THREE.Group();
    g.position.set(-3.15, 0, -3.15);

    // Palacio / Casa de la Cultura de la Alquería (Real extruded 3-arch colonnade + gable roof!)
    const pal = new THREE.Group();
    pal.position.set(-0.48, 0, -0.52);
    pal.rotation.y = Math.PI * 0.25;
    pal.add(createContactShadow(1.65, 1.15, aoTex));
    pal.add(rbox(1.38, 0.68, 0.78, 0.03, ochreMat, 0, 0.34, -0.06));
    const loggia = createArchedWall(1.32, 0.34, 0.1, 3, creamStone, 0.72);
    loggia.position.set(0, 0.02, 0.36);
    pal.add(loggia);
    pal.add(rbox(1.42, 0.06, 0.88, 0.02, creamStone, 0, 0.7, -0.02));
    const pRoof = createGableRoof(0.92, 1.48, 0.3, roofMat, ochreMat);
    pRoof.rotation.y = Math.PI / 2;
    pRoof.position.set(0, 0.72, -0.04);
    pal.add(pRoof);
    [-0.4, 0, 0.4].forEach(wx => pal.add(rbox(0.16, 0.2, 0.03, 0.005, windowMat, wx, 0.52, 0.34)));
    g.add(pal);

    // Sculpted 2-Tier Andalusian Stone Fountain (LatheGeometry!)
    const fount = createLatheFountain(creamStone, waterMat, 0.95);
    fount.position.set(0.55, 0, 0.52);
    g.add(fount);
    const jet = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.4, 8),
      new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.78 })
    );
    jet.position.set(0.55, 0.7, 0.52);
    jet.userData.animated = true;
    g.add(jet);

    animatedCallbacks.push((time) => {
      jet.scale.y = 0.82 + Math.sin(time * 7.5) * 0.22;
    });

    // Lush sculpted grove (Oranges, Cypresses, Palm, Park Lamp)
    g.add(createLushTree(0.85, 'orange').translateX(-1.12).translateZ(0.82));
    g.add(createLushTree(0.88, 'cypress').translateX(0.95).translateZ(-0.98));
    g.add(createLushTree(0.75, 'cypress').translateX(0.68).translateZ(-1.12));
    g.add(createLushTree(0.78, 'palm').translateX(-0.28).translateZ(0.95));
    g.add(createLushTree(0.72, 'orange').translateX(1.05).translateZ(-0.12));
    g.add(createStreetLamp(lampBulbMat, 0.92).translateX(1.12).translateZ(0.92));

    city.add(g);
  }

  // ==================================================================
  // 6. NE DISTRICT: 🎡 RECINTO FERIAL VISTAZUL (Extruded Triple-Arch Portada + 10-Pod Noria!)
  // ==================================================================
  {
    const g = new THREE.Group();
    g.position.set(3.15, 0, -3.15);

    const feriaRed = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.52 });
    const feriaGold = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.65 });
    nightEmissives.push({ mat: feriaGold, day: 0.42, night: 2.2 });

    // Real Extruded Triple-Arch Portada de Feria facing SW toward the central plaza!
    const portada = new THREE.Group();
    portada.position.set(-0.42, 0, 0.52);
    portada.rotation.y = -Math.PI * 0.25;
    const wall = createArchedWall(1.48, 0.86, 0.16, 3, feriaRed, 0.66);
    portada.add(wall);
    portada.add(rbox(1.56, 0.14, 0.2, 0.02, feriaGold, 0, 0.92, 0));
    portada.add(rbox(0.68, 0.24, 0.18, 0.02, creamStone, 0, 1.1, 0));
    portada.add(new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.26, 6), feriaGold).translateY(1.34));
    g.add(portada);

    // Two Striped Feria Casetas
    const casetaGreen = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.68 });
    const addCaseta = (x, z, roofC) => {
      const cg = new THREE.Group();
      cg.position.set(x, 0, z);
      cg.add(createContactShadow(0.66, 0.66, aoTex));
      cg.add(rbox(0.54, 0.42, 0.54, 0.02, stuccoMat, 0, 0.21, 0));
      cg.add(createGableRoof(0.6, 0.6, 0.22, roofC, feriaGold).translateY(0.41));
      g.add(cg);
    };
    addCaseta(-0.98, -0.78, casetaGreen);
    addCaseta(0.85, 0.72, feriaRed);

    // Rotating 3D Ferris Wheel (Noria) with Double Rims & 10 Upright Swinging Gondolas!
    const noria = new THREE.Group();
    noria.position.set(0.42, 0, -0.38);
    noria.rotation.y = -Math.PI * 0.25;
    const wheel = new THREE.Group();
    wheel.position.set(0, 1.2, 0);
    wheel.userData.animated = true;
    wheel.add(new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.03, 6, 24), feriaGold).translateZ(0.07));
    wheel.add(new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.03, 6, 24), feriaGold).translateZ(-0.07));
    wheel.add(cyl(0.12, 0.12, 0.22, 10, feriaRed, 0, 0, 0).rotateX(Math.PI / 2));

    const gondolas = [];
    const podCols = [0xef4444, 0x22c55e, 0x3b82f6, 0xf59e0b, 0xec4899, 0x06b6d4, 0xa855f7, 0x84cc16, 0xf97316, 0xfacc15];
    const spokeGeo = new THREE.CylinderGeometry(0.01, 0.01, 1.56, 5);
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const spoke = new THREE.Mesh(spokeGeo, chromeMat);
      spoke.rotation.z = ang;
      wheel.add(spoke);
      const pod = new THREE.Group();
      pod.position.set(Math.cos(ang) * 0.78, Math.sin(ang) * 0.78, 0);
      pod.add(rbox(0.13, 0.14, 0.14, 0.02, new THREE.MeshStandardMaterial({ color: podCols[i], emissive: podCols[i], emissiveIntensity: 0.35 }), 0, -0.05, 0));
      wheel.add(pod);
      gondolas.push(pod);
    }
    noria.add(wheel);
    [-0.25, 0.25].forEach((ax) => {
      const leg = cyl(0.025, 0.04, 1.28, 6, darkMetal, ax, 0.62, 0);
      leg.rotation.z = ax < 0 ? -0.18 : 0.18;
      noria.add(leg);
    });
    g.add(noria);

    animatedCallbacks.push((time) => {
      const rot = time * 0.55;
      wheel.rotation.z = rot;
      gondolas.forEach(p => { p.rotation.z = -rot; });
    });

    city.add(g);
  }

  // ==================================================================
  // 7. EAST-CENTER: 🐎 GRAN HIPÓDROMO + ENTRENÚCLEOS MODERN TOWERS
  // ==================================================================
  {
    const g = new THREE.Group();
    g.position.set(3.75, 0, -0.05);
    g.rotation.y = -Math.PI / 2;

    // Gran Hipódromo Grandstand + Animated Galloping Horses!
    const hip = new THREE.Group();
    hip.position.set(-0.42, 0, 0);
    const rail = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.018, 5, 18), creamStone);
    rail.rotation.x = Math.PI / 2;
    rail.scale.set(1.55, 0.85, 1);
    rail.position.set(0, 0.07, 0.12);
    hip.add(rail);

    hip.add(rbox(1.1, 0.42, 0.38, 0.025, stuccoMat, 0, 0.21, -0.38));
    const canopy = rbox(1.22, 0.05, 0.56, 0.02, new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }), 0, 0.64, -0.22);
    canopy.rotation.x = -0.2;
    hip.add(canopy);
    [-0.45, 0, 0.45].forEach(mx => hip.add(cyl(0.02, 0.025, 0.62, 6, chromeMat, mx, 0.38, -0.46)));

    const horses = [0x78350f, 0x1c1917, 0xb45309].map((col, idx) => {
      const h = new THREE.Group();
      h.userData.animated = true;
      const hm = new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 });
      h.add(rbox(0.055, 0.055, 0.13, 0.015, hm, 0, 0.07, 0));
      h.add(rbox(0.045, 0.05, 0.045, 0.01, new THREE.MeshStandardMaterial({ color: idx === 0 ? 0xef4444 : idx === 1 ? 0x38bdf8 : 0xfacc15 }), 0, 0.12, -0.01));
      hip.add(h);
      return { h, phase: idx * 2.1, r: 0.34 + idx * 0.05 };
    });

    animatedCallbacks.push((time) => {
      horses.forEach(({ h, phase, r }) => {
        const a = time * 1.5 + phase;
        h.position.set(Math.cos(a) * r * 1.48, 0.03 + Math.abs(Math.sin(time * 12 + phase)) * 0.035, 0.12 + Math.sin(a) * r * 0.78);
        h.rotation.y = -a;
      });
    });
    g.add(hip);

    // Entrenúcleos Sleek Twin Modern Towers (Glass + White Cantilevered Terraces!)
    const ent = new THREE.Group();
    ent.position.set(0.74, 0, 0);
    ent.add(createContactShadow(1.05, 0.9, aoTex));
    ent.add(rbox(0.54, 1.42, 0.54, 0.025, glassTowerMat, -0.18, 0.71, -0.08));
    [0.36, 0.68, 1.0, 1.32, 1.46].forEach(y => ent.add(rbox(0.64, 0.055, 0.64, 0.015, stuccoMat, -0.18, y, -0.08)));
    ent.add(rbox(0.46, 1.02, 0.46, 0.025, glassTowerMat, 0.34, 0.51, 0.12));
    [0.34, 0.64, 0.94, 1.06].forEach(y => ent.add(rbox(0.54, 0.05, 0.54, 0.015, stuccoMat, 0.34, y, 0.12)));
    g.add(ent);

    city.add(g);
  }

  // ==================================================================
  // 8. SE DISTRICT: 🏛️ AYUNTAMIENTO (5-Arch Extruded Palace + Clock Tower) + VALME + CONDEQUINTO
  // ==================================================================
  {
    const g = new THREE.Group();
    g.position.set(3.15, 0, 3.15);

    // Ayuntamiento de Dos Hermanas facing NW toward central plaza!
    const ayu = new THREE.Group();
    ayu.position.set(0.28, 0, 0.32);
    ayu.rotation.y = -Math.PI * 0.75;
    ayu.add(createContactShadow(2.25, 1.25, aoTex));

    ayu.add(rbox(1.92, 0.84, 0.82, 0.03, stuccoMat, 0, 0.42, -0.06));
    // Real Extruded 5-Arch Colonnade!
    const arches = createArchedWall(1.86, 0.38, 0.12, 5, ochreMat, 0.72);
    arches.position.set(0, 0.02, 0.36);
    ayu.add(arches);
    ayu.add(rbox(1.98, 0.07, 0.92, 0.02, creamStone, 0, 0.86, -0.02));
    const aRoof = createGableRoof(0.96, 2.02, 0.32, roofMat, ochreMat);
    aRoof.rotation.y = Math.PI / 2;
    aRoof.position.set(0, 0.89, -0.04);
    ayu.add(aRoof);

    // Upper floor Juliette balconies
    for (let i = -2; i <= 2; i++) {
      const bx = i * 0.36;
      ayu.add(rbox(0.18, 0.24, 0.03, 0.005, windowMat, bx, 0.64, 0.36));
      ayu.add(rbox(0.25, 0.03, 0.1, 0.008, creamStone, bx, 0.5, 0.4));
      ayu.add(rbox(0.24, 0.08, 0.015, 0.004, darkMetal, bx, 0.56, 0.44));
    }

    // Sculpted Clock Tower + Lathe Bell Cupola
    ayu.add(rbox(0.56, 0.76, 0.56, 0.025, stuccoMat, 0, 1.32, -0.06));
    ayu.add(rbox(0.64, 0.07, 0.64, 0.02, ochreMat, 0, 1.72, -0.06));
    const spire = enableShadow(new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.38, 4), roofMat));
    spire.rotation.y = Math.PI / 4; spire.position.set(0, 1.94, -0.06); ayu.add(spire);
    const clockMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef08a, emissiveIntensity: 0.48 });
    nightEmissives.push({ mat: clockMat, day: 0.28, night: 1.9 });
    ayu.add(new THREE.Mesh(new THREE.CircleGeometry(0.17, 18), clockMat).translateY(1.4).translateZ(0.23));
    ayu.add(createFlag(0xdc2626, -0.78, 0, 0.54, animatedCallbacks));
    ayu.add(createFlag(0x16a34a, 0.78, 0, 0.54, animatedCallbacks));
    g.add(ayu);

    // Carreta Floral de la Romería de Valme on Plaza Edge
    const valme = new THREE.Group();
    valme.position.set(-0.92, 0, 0.72);
    valme.rotation.y = 0.22;
    const wood = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    const whiteF = new THREE.MeshStandardMaterial({ color: 0xfff5f5, roughness: 0.6 });
    const pinkF = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.22 });
    nightEmissives.push({ mat: pinkF, day: 0.15, night: 1.0 });
    valme.add(rbox(0.82, 0.1, 0.48, 0.02, wood, 0, 0.19, 0));
    const canopy = enableShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.78, 14, 1, false, 0, Math.PI), whiteF));
    canopy.rotation.z = Math.PI / 2; canopy.position.set(0, 0.48, 0); valme.add(canopy);
    for (let x = -0.32; x <= 0.32; x += 0.16) {
      valme.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.065, 0), pinkF).translateX(x).translateY(0.76));
    }
    g.add(valme);

    // Condequinto Luxury Villa + Glowing Turquoise Pool
    const villa = new THREE.Group();
    villa.position.set(0.88, 0, -0.92);
    villa.add(rbox(0.86, 0.48, 0.52, 0.025, stuccoMat, -0.06, 0.24, -0.1));
    villa.add(createGableRoof(0.6, 0.92, 0.2, roofMat, ochreMat).rotateY(Math.PI / 2).translateY(0.47).translateZ(-0.1));
    villa.add(rbox(0.56, 0.04, 0.44, 0.015, waterMat, 0.04, 0.025, 0.34));
    g.add(villa);

    g.add(createLushTree(0.72, 'orange').translateX(-1.05).translateZ(-0.95));
    g.add(createStreetLamp(lampBulbMat, 0.9).translateX(-0.75).translateZ(-0.65));

    city.add(g);
  }

  // ==================================================================
  // 9. SCULPTED 3D CARD HOLDERS (ZERO OVERLAP WITH LAMPS OR BUILDINGS!)
  // ==================================================================
  city.add(createCardHolder(0xd97706, -1.78, 0, 1.78, 0.78));  // Caja Nazarena
  city.add(createCardHolder(0x16a34a, 1.78, 0, -1.78, 0.78));  // Suerte

  // 4 Victorian Streetlamps neatly placed at the 4 compass corners of the Roundabout sidewalk!
  const makeGlowTex = (hexStr) => {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, hexStr);
    g.addColorStop(0.35, hexStr + '88');
    g.addColorStop(1, hexStr + '00');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };

  const glowSprites = [];
  const addHalo = (hexStr, x, y, z, size, dayOp = 0.0, nightOp = 0.72) => {
    const sm = new THREE.SpriteMaterial({
      map: makeGlowTex(hexStr),
      transparent: true,
      opacity: dayOp,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const sp = new THREE.Sprite(sm);
    sp.position.set(x, y, z);
    sp.scale.set(size, size, 1);
    city.add(sp);
    glowSprites.push({ mat: sm, dayOp, nightOp });
  };

  const lampAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  lampAngles.forEach((a) => {
    const lx = Math.cos(a) * 1.62;
    const lz = Math.sin(a) * 1.62;
    const lamp = createStreetLamp(lampBulbMat, 0.92);
    lamp.position.set(lx, 0, lz);
    city.add(lamp);
    addHalo('#fbbf24', lx, 0.65, lz, 0.85, 0.0, 0.7);
  });

  // Soft neon halos over Privé, La B3, Club Kristal, IES Gonzalo Nazareno & Noria
  addHalo('#f59e0b', 0, 1.3, 4.15, 2.2, 0.08, 0.75);       // Privé gold glow
  addHalo('#22d3ee', -3.4, 1.3, 0, 2.4, 0.08, 0.78);       // La B3 cyan glow
  addHalo('#ec4899', -3.6, 1.1, 0.4, 1.9, 0.06, 0.68);     // La B3 pink glow
  addHalo('#c084fc', 0, 1.45, -3.55, 2.3, 0.08, 0.78);     // Club Kristal violet glow
  addHalo('#fb923c', -3.18, 1.35, 2.6, 1.8, 0.0, 0.55);    // IES Gonzalo Nazareno sign glow
  addHalo('#facc15', 3.45, 1.25, -3.45, 2.1, 0.0, 0.62);   // Feria Noria glow

  animatedCallbacks.push((time, isNight) => {
    glowSprites.forEach((g, idx) => {
      const target = isNight ? g.nightOp * (0.9 + Math.sin(time * 3 + idx) * 0.1) : g.dayOp;
      g.mat.opacity += (target - g.mat.opacity) * 0.12;
    });
  });

  // ==================================================================
  // 10. ANIMATED ROUNDABOUT TRAFFIC (4 Colorful Mini Cars circling the Plaza!)
  // ==================================================================
  const cars = [0xdc2626, 0x2563eb, 0xf59e0b, 0x10b981].map((col, idx) => {
    const c = createMiniCar(col, nightEmissives);
    city.add(c);
    return { car: c, offset: (idx / 4) * Math.PI * 2 };
  });

  animatedCallbacks.push((time) => {
    const r = 1.92;
    cars.forEach(({ car, offset }) => {
      const a = time * 0.52 + offset;
      car.position.set(Math.cos(a) * r, 0.005, Math.sin(a) * r);
      car.rotation.y = -a;
    });
  });

  // ==================================================================
  // 11. LIVING CITY MICRO-ANIMATIONS (IES Basketball + Alquería Birds!)
  // ==================================================================
  // Bouncing orange basketball on the IES Gonzalo Nazareno court (x=-3.18, z=3.84)
  const bball = new THREE.Mesh(
    new THREE.SphereGeometry(0.058, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.45, emissive: 0x9a3412, emissiveIntensity: 0.15 })
  );
  bball.castShadow = false;
  bball.userData.animated = true;
  city.add(bball);

  // Flock of 5 white pigeons/birds circling gracefully above Parque de la Alquería (-2.4, -2.4)
  const birdMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
  const bodyGeo = new THREE.BoxGeometry(0.045, 0.032, 0.09);
  const wingGeo = new THREE.BoxGeometry(0.11, 0.012, 0.045);
  const birds = Array.from({ length: 5 }, (_, idx) => {
    const bg = new THREE.Group();
    bg.userData.animated = true;
    const body = new THREE.Mesh(bodyGeo, birdMat);
    const wingL = new THREE.Mesh(wingGeo, birdMat);
    wingL.position.set(-0.055, 0.01, 0);
    const wingR = new THREE.Mesh(wingGeo, birdMat);
    wingR.position.set(0.055, 0.01, 0);
    bg.add(body, wingL, wingR);
    city.add(bg);
    return {
      group: bg,
      wingL,
      wingR,
      angleOff: (idx / 5) * Math.PI * 2,
      radius: 0.85 + (idx % 3) * 0.28,
      baseY: 2.05 + (idx % 3) * 0.22,
      speed: 0.55 + (idx % 2) * 0.14
    };
  });

  animatedCallbacks.push((time) => {
    // Basketball arcs back & forth between the two hoops with crisp court bounces
    const cycle = (time * 0.72) % 2;
    const dir = cycle < 1 ? cycle : 2 - cycle;
    const bx = -3.72 + dir * 1.08;
    const bz = 3.84 + Math.sin(dir * Math.PI * 2) * 0.18;
    const bounce = Math.abs(Math.sin(time * 5.2)) * 0.34;
    const shotArc = Math.sin(dir * Math.PI) * 0.42;
    bball.position.set(bx, 0.075 + Math.max(bounce, shotArc), bz);
    bball.rotation.z = -time * 6;

    // Birds circling with gentle flapping wings
    birds.forEach((b, i) => {
      const a = time * b.speed + b.angleOff;
      b.group.position.set(
        -2.45 + Math.cos(a) * b.radius,
        b.baseY + Math.sin(time * 2.2 + i) * 0.14,
        -2.35 + Math.sin(a) * b.radius
      );
      b.group.rotation.y = -a;
      const flap = Math.sin(time * 9.5 + i * 1.4) * 0.58;
      b.wingL.rotation.z = flap;
      b.wingR.rotation.z = -flap;
    });
  });

  // Merge all static landmarks/trees/windows by material into ~22 batched GPU draw calls!
  optimizeStaticCity(city);
}
