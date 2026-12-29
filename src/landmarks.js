import * as THREE from 'three';
import { createSignTexture } from './textures.js';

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

function createTree(scale = 1, isOrangeTree = false) {
  const g = new THREE.Group();
  const trunk = cyl(0.06 * scale, 0.09 * scale, 0.45 * scale, 7,
    new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 }), 0, 0.22 * scale, 0);
  g.add(trunk);

  const foliageMat = new THREE.MeshStandardMaterial({ color: isOrangeTree ? 0x1e6f31 : 0x166534, roughness: 0.8 });
  const c1 = shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(0.32 * scale, 1), foliageMat));
  c1.position.set(0, 0.58 * scale, 0);
  g.add(c1);

  if (isOrangeTree) {
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });
    const offsets = [[0.2, 0.55, 0.14], [-0.18, 0.62, 0.12], [0.05, 0.72, -0.18], [-0.12, 0.48, -0.16]];
    for (const [ox, oy, oz] of offsets) {
      const o = new THREE.Mesh(new THREE.SphereGeometry(0.055 * scale, 8, 8), orangeMat);
      o.position.set(ox * scale, oy * scale, oz * scale);
      g.add(o);
    }
  }
  return g;
}

export function buildAllLandmarks(scene, getTileTransform, nightEmissives, animatedCallbacks) {
  const landmarksGroup = new THREE.Group();
  scene.add(landmarksGroup);

  const stuccoMat = new THREE.MeshStandardMaterial({ color: 0xf7f2e7, roughness: 0.85 });
  const ochreMat = new THREE.MeshStandardMaterial({ color: 0xe6a13e, roughness: 0.78 });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xb94a2c, roughness: 0.82 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, metalness: 0.4, roughness: 0.15 });
  const windowLitMat = new THREE.MeshStandardMaterial({
    color: 0x334155, emissive: 0xffd166, emissiveIntensity: 0.15, roughness: 0.25
  });
  nightEmissives.push({ mat: windowLitMat, day: 0.1, night: 1.4 });

  // Place a landmark just behind the outer edge of a tile so tokens never collide with it!
  function mountOutsideTile(tileId, model, extraOut = 1.15, extraY = 0) {
    const t = getTileTransform(tileId);
    const holder = new THREE.Group();
    holder.position.set(
      t.x + t.outX * extraOut,
      t.y + extraY,
      t.z + t.outZ * extraOut
    );
    holder.rotation.y = t.rotY + Math.PI;
    holder.add(model);
    landmarksGroup.add(holder);
    return holder;
  }

  // ------------------------------------------------------------------
  // 1. IES GONZALO NAZARENO (Tile 10 — LA CÁRCEL)
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    // Base courtyard slab
    g.add(box(2.8, 0.12, 2.2, new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.9 }), 0, 0.06, 0));
    // Main Andalusian Institute building (2 stories, ochre + white stucco)
    g.add(box(2.3, 0.95, 1.05, stuccoMat, 0, 0.58, -0.35));
    g.add(box(2.36, 0.18, 1.1, ochreMat, 0, 0.19, -0.35));
    // Pitched terracotta roof
    const roof = shadow(new THREE.Mesh(new THREE.ConeGeometry(1.72, 0.48, 4), terracottaMat));
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.1, 1, 0.65);
    roof.position.set(0, 1.28, -0.35);
    g.add(roof);

    // Windows + Detention Iron Bars
    for (let i = -3; i <= 3; i++) {
      g.add(box(0.22, 0.22, 0.04, windowLitMat, i * 0.3, 0.78, 0.18));
      g.add(box(0.22, 0.22, 0.04, windowLitMat, i * 0.3, 0.44, 0.18));
      // Bars on windows
      g.add(box(0.025, 0.24, 0.06, darkMetal, i * 0.3 - 0.05, 0.78, 0.19));
      g.add(box(0.025, 0.24, 0.06, darkMetal, i * 0.3 + 0.05, 0.78, 0.19));
    }

    // Front iron school gate & fence
    for (let x = -1.25; x <= 1.25; x += 0.2) {
      g.add(box(0.035, 0.48, 0.035, darkMetal, x, 0.34, 0.92));
    }
    g.add(box(2.55, 0.04, 0.05, darkMetal, 0, 0.54, 0.92));
    // Entrance arch pillars
    g.add(box(0.16, 0.62, 0.16, ochreMat, -0.36, 0.41, 0.92));
    g.add(box(0.16, 0.62, 0.16, ochreMat, 0.36, 0.41, 0.92));

    // Basketball hoop in courtyard
    g.add(cyl(0.03, 0.03, 0.55, 6, darkMetal, 0.95, 0.38, 0.55));
    g.add(box(0.28, 0.2, 0.03, stuccoMat, 0.95, 0.64, 0.52));

    // Glowing Roof Plaque: IES GONZALO NAZARENO
    const signMat = new THREE.MeshStandardMaterial({
      map: createSignTexture('IES GONZALO NAZARENO', '#7c2d12', '#fef3c7', '#fb923c'),
      emissive: 0xffedd5,
      emissiveMap: createSignTexture('IES GONZALO NAZARENO', '#7c2d12', '#fef3c7', '#fb923c'),
      emissiveIntensity: 0.35
    });
    nightEmissives.push({ mat: signMat, day: 0.25, night: 1.3 });
    g.add(box(1.9, 0.42, 0.08, signMat, 0, 1.56, 0.15));

    const t10 = getTileTransform(10);
    const holder = new THREE.Group();
    holder.position.set(t10.x - 1.9, t10.y, t10.z + 1.9);
    holder.rotation.y = Math.PI * 0.25;
    holder.add(g);
    landmarksGroup.add(holder);
  }

  // ------------------------------------------------------------------
  // 2. ESTACIÓN 1/3: PRIVÉ (Tile 5) — Luxury Gold & Onyx VIP Club
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const onyx = new THREE.MeshStandardMaterial({ color: 0x17151f, metalness: 0.35, roughness: 0.35 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.2, emissive: 0x78350f, emissiveIntensity: 0.25 });
    nightEmissives.push({ mat: gold, day: 0.2, night: 1.1 });

    g.add(box(2.1, 0.92, 1.25, onyx, 0, 0.46, 0));
    // Gold cornice & columns
    g.add(box(2.2, 0.1, 1.35, gold, 0, 0.96, 0));
    g.add(cyl(0.06, 0.06, 0.82, 10, gold, -0.62, 0.42, 0.66));
    g.add(cyl(0.06, 0.06, 0.82, 10, gold, 0.62, 0.42, 0.66));
    // Red VIP carpet
    g.add(box(0.75, 0.03, 0.65, new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.9 }), 0, 0.02, 0.88));

    const signTex = createSignTexture('★ PRIVÉ ★', '#14101f', '#fde047', '#f59e0b');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xfde047, emissiveMap: signTex, emissiveIntensity: 0.55 });
    nightEmissives.push({ mat: signMat, day: 0.45, night: 1.8 });
    g.add(box(1.55, 0.42, 0.08, signMat, 0, 1.24, 0.55));

    // Sweeping VIP Spotlight Beams
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.14, depthWrite: false, blending: THREE.AdditiveBlending });
    const b1 = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.4, 12, 1, true), beamMat);
    b1.position.set(-0.7, 2.1, 0);
    const b2 = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.4, 12, 1, true), beamMat);
    b2.position.set(0.7, 2.1, 0);
    g.add(b1, b2);

    animatedCallbacks.push((time, isNight) => {
      beamMat.opacity = isNight ? 0.24 : 0.06;
      b1.rotation.z = Math.sin(time * 1.6) * 0.42;
      b2.rotation.z = -Math.sin(time * 1.6 + 1) * 0.42;
    });

    mountOutsideTile(5, g, 1.72);
  }

  // ------------------------------------------------------------------
  // 3. ESTACIÓN 2/3: LA B3 (Tile 15) — Iconic Mega Club with Neon Beams
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const clubDark = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.4, roughness: 0.45 });
    const neonCyan = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.7 });
    const neonPink = new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xec4899, emissiveIntensity: 0.7 });
    nightEmissives.push({ mat: neonCyan, day: 0.6, night: 2.2 });
    nightEmissives.push({ mat: neonPink, day: 0.6, night: 2.2 });

    // Wide mega-club hangar + modern slanted side wing
    g.add(box(2.3, 0.88, 1.35, clubDark, 0, 0.44, 0));
    g.add(box(1.1, 1.22, 0.9, clubDark, -0.5, 0.61, -0.1));
    // Neon LED strips
    g.add(box(2.34, 0.06, 1.38, neonCyan, 0, 0.86, 0));
    g.add(box(2.34, 0.05, 1.38, neonPink, 0, 0.28, 0));

    const signTex = createSignTexture('LA B3 CLUB', '#0b1020', '#22d3ee', '#ec4899');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0x67e8f9, emissiveMap: signTex, emissiveIntensity: 0.6 });
    nightEmissives.push({ mat: signMat, day: 0.5, night: 2.0 });
    g.add(box(1.7, 0.46, 0.1, signMat, 0.2, 1.32, 0.45));

    // Twin laser beams
    const laserMat1 = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.15, depthWrite: false, blending: THREE.AdditiveBlending });
    const laserMat2 = new THREE.MeshBasicMaterial({ color: 0xec4899, transparent: true, opacity: 0.15, depthWrite: false, blending: THREE.AdditiveBlending });
    const l1 = new THREE.Mesh(new THREE.ConeGeometry(0.48, 2.7, 12, 1, true), laserMat1);
    l1.position.set(-0.6, 2.25, 0);
    const l2 = new THREE.Mesh(new THREE.ConeGeometry(0.48, 2.7, 12, 1, true), laserMat2);
    l2.position.set(0.6, 2.25, 0);
    g.add(l1, l2);

    animatedCallbacks.push((time, isNight) => {
      const pulse = 0.85 + Math.sin(time * 5.2) * 0.15;
      laserMat1.opacity = (isNight ? 0.28 : 0.07) * pulse;
      laserMat2.opacity = (isNight ? 0.28 : 0.07) * pulse;
      l1.rotation.z = Math.cos(time * 2.1) * 0.48;
      l1.rotation.x = Math.sin(time * 1.4) * 0.25;
      l2.rotation.z = -Math.cos(time * 2.1 + 0.8) * 0.48;
      l2.rotation.x = -Math.sin(time * 1.4) * 0.25;
    });

    mountOutsideTile(15, g, 1.4);
  }

  // ------------------------------------------------------------------
  // 4. ESTACIÓN 3/3: CLUB KRISTAL (Tile 25) — Crystal Dome & Spinning Disco Ball
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, metalness: 0.5, roughness: 0.25 });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xa5f3fc, emissive: 0x6366f1, emissiveIntensity: 0.35,
      metalness: 0.7, roughness: 0.08, transparent: true, opacity: 0.82
    });
    nightEmissives.push({ mat: crystalMat, day: 0.3, night: 1.4 });

    g.add(box(2.15, 0.55, 1.3, baseMat, 0, 0.28, 0));
    const dome = shadow(new THREE.Mesh(new THREE.IcosahedronGeometry(0.76, 0), crystalMat));
    dome.scale.set(1.2, 0.82, 0.85);
    dome.position.set(0, 0.92, 0);
    g.add(dome);

    // Spinning mini disco sphere on top
    const disco = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.24, 1),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.95, roughness: 0.1, emissive: 0xc084fc, emissiveIntensity: 0.4 })
    );
    disco.position.set(0, 1.72, 0);
    g.add(disco);

    const signTex = createSignTexture('CLUB KRISTAL', '#1e1b4b', '#e0e7ff', '#a855f7');
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xc084fc, emissiveMap: signTex, emissiveIntensity: 0.55 });
    nightEmissives.push({ mat: signMat, day: 0.45, night: 1.8 });
    g.add(box(1.65, 0.4, 0.08, signMat, 0, 0.65, 0.72));

    animatedCallbacks.push((time) => {
      disco.rotation.y = time * 1.9;
      dome.rotation.y = Math.sin(time * 0.6) * 0.12;
    });

    mountOutsideTile(25, g, 1.35);
  }

  // ------------------------------------------------------------------
  // 5. AYUNTAMIENTO / PLAZA DE LA CONSTITUCIÓN (Tile 0 — SALIDA)
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    g.add(box(2.5, 0.95, 1.15, stuccoMat, 0, 0.48, 0));
    g.add(box(2.58, 0.12, 1.22, ochreMat, 0, 0.98, 0));
    // Clock Tower
    g.add(box(0.68, 0.85, 0.68, stuccoMat, 0, 1.4, 0));
    const spire = shadow(new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.45, 4), terracottaMat));
    spire.rotation.y = Math.PI / 4;
    spire.position.set(0, 2.04, 0);
    g.add(spire);
    // Clock face
    const clock = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16),
      new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef3c7, emissiveIntensity: 0.4 }));
    clock.position.set(0, 1.5, 0.35);
    g.add(clock);
    // Arches
    for (let x = -0.8; x <= 0.8; x += 0.4) {
      g.add(box(0.22, 0.42, 0.06, windowLitMat, x, 0.32, 0.58));
      g.add(box(0.2, 0.24, 0.06, windowLitMat, x, 0.72, 0.58));
    }

    const t0 = getTileTransform(0);
    const holder = new THREE.Group();
    holder.position.set(t0.x + 1.55, t0.y, t0.z + 1.55);
    holder.rotation.y = -Math.PI * 0.75;
    holder.add(g);
    landmarksGroup.add(holder);
  }

  // ------------------------------------------------------------------
  // 6. PARQUE DE LA ALQUERÍA (Tile 20 — PARKING GRATUITO)
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    g.add(box(2.7, 0.1, 2.1, new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.95 }), 0, 0.05, 0));
    // Miniature Casa de la Cultura (yellow Andalusian mansion)
    g.add(box(1.3, 0.72, 0.85, new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.8 }), -0.45, 0.42, -0.35));
    const r = shadow(new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.36, 4), terracottaMat));
    r.rotation.y = Math.PI / 4;
    r.scale.set(1.15, 1, 0.8);
    r.position.set(-0.45, 0.95, -0.35);
    g.add(r);

    // Fountain with animated shimmering water
    g.add(cyl(0.46, 0.52, 0.2, 16, new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.8 }), 0.65, 0.15, 0.25));
    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.06, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.1, metalness: 0.3, emissive: 0x0284c7, emissiveIntensity: 0.2 })
    );
    water.position.set(0.65, 0.24, 0.25);
    g.add(water);
    const jet = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, 0.45, 8),
      new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.75 })
    );
    jet.position.set(0.65, 0.46, 0.25);
    g.add(jet);

    // Lush trees
    g.add(createTree(0.95, false).translateX(-1.0).translateZ(0.55));
    g.add(createTree(0.85, true).translateX(0.95).translateZ(-0.55));
    g.add(createTree(0.75, false).translateX(0.15).translateZ(-0.68));

    animatedCallbacks.push((time) => {
      jet.scale.y = 0.8 + Math.sin(time * 7) * 0.22;
      water.position.y = 0.23 + Math.sin(time * 4) * 0.015;
    });

    const t20 = getTileTransform(20);
    const holder = new THREE.Group();
    holder.position.set(t20.x - 1.55, t20.y, t20.z - 1.55);
    holder.rotation.y = Math.PI * 0.25;
    holder.add(g);
    landmarksGroup.add(holder);
  }

  // ------------------------------------------------------------------
  // 7. ¡AL GONZALO NAZARENO! (Tile 30) — Patrol Checkpoint + Flashing Sirens
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    g.add(box(1.5, 0.12, 1.3, new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 }), 0, 0.06, 0));
    g.add(box(0.85, 0.65, 0.65, stuccoMat, 0, 0.44, -0.15));
    g.add(box(0.92, 0.1, 0.72, new THREE.MeshStandardMaterial({ color: 0x1e3a8a }), 0, 0.8, -0.15));
    const redLight = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.5 }));
    redLight.position.set(-0.22, 0.94, -0.15);
    const blueLight = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.5 }));
    blueLight.position.set(0.22, 0.94, -0.15);
    g.add(redLight, blueLight);

    animatedCallbacks.push((time) => {
      const alt = Math.sin(time * 9) > 0;
      redLight.material.emissiveIntensity = alt ? 2.6 : 0.2;
      blueLight.material.emissiveIntensity = alt ? 0.2 : 2.6;
    });

    const t30 = getTileTransform(30);
    const holder = new THREE.Group();
    holder.position.set(t30.x + 1.45, t30.y, t30.z - 1.45);
    holder.rotation.y = -Math.PI * 0.25;
    holder.add(g);
    landmarksGroup.add(holder);
  }

  // ------------------------------------------------------------------
  // 8. RECINTO FERIAL VISTAZUL (Tile 24) — Portada + Rotating 3D Noria!
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const portadaMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6 });
    const yellowTrim = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 0.45 });
    nightEmissives.push({ mat: yellowTrim, day: 0.35, night: 1.6 });

    g.add(box(0.24, 1.05, 0.24, portadaMat, -0.58, 0.52, 0.2));
    g.add(box(0.24, 1.05, 0.24, portadaMat, 0.58, 0.52, 0.2));
    g.add(box(1.45, 0.26, 0.28, yellowTrim, 0, 1.08, 0.2));

    // Rotating Noria (Ferris Wheel)
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0, 1.15, -0.45);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.04, 8, 24), yellowTrim);
    wheelGroup.add(rim);
    const gondolaColors = [0xef4444, 0x22c55e, 0x3b82f6, 0xf59e0b, 0xec4899, 0x06b6d4];
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.36, 6), darkMetal);
      spoke.rotation.z = ang;
      wheelGroup.add(spoke);
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14),
        new THREE.MeshStandardMaterial({ color: gondolaColors[i], emissive: gondolaColors[i], emissiveIntensity: 0.3 }));
      pod.position.set(Math.cos(ang) * 0.68, Math.sin(ang) * 0.68, 0);
      wheelGroup.add(pod);
    }
    g.add(wheelGroup);
    // Support A-frame
    g.add(cyl(0.03, 0.04, 1.25, 6, darkMetal, -0.25, 0.6, -0.45));
    g.add(cyl(0.03, 0.04, 1.25, 6, darkMetal, 0.25, 0.6, -0.45));

    animatedCallbacks.push((time) => {
      wheelGroup.rotation.z = time * 0.65;
    });

    mountOutsideTile(24, g, 1.32);
  }

  // ------------------------------------------------------------------
  // 9. ROMERÍA DE VALME (Tile 35) — Carreta Floral Andaluza
  // ------------------------------------------------------------------
  {
    const g = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 });
    const floralWhite = new THREE.MeshStandardMaterial({ color: 0xfff1f2, roughness: 0.65 });
    const floralAccent = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.2 });
    nightEmissives.push({ mat: floralAccent, day: 0.15, night: 0.9 });

    g.add(box(1.1, 0.16, 0.65, wood, 0, 0.28, 0));
    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.07, 14);
    [[-0.38, 0.36], [0.38, 0.36], [-0.38, -0.36], [0.38, -0.36]].forEach(([wx, wz]) => {
      const w = shadow(new THREE.Mesh(wheelGeo, wood));
      w.rotation.x = Math.PI / 2;
      w.position.set(wx, 0.22, wz);
      g.add(w);
    });
    // Floral arched canopy
    const canopy = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.08, 12, 1, false, 0, Math.PI), floralWhite));
    canopy.rotation.z = Math.PI / 2;
    canopy.position.set(0, 0.72, 0);
    g.add(canopy);
    // Flower crown dots
    for (let x = -0.45; x <= 0.45; x += 0.22) {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), floralAccent).translateX(x).translateY(1.06));
    }
    mountOutsideTile(35, g, 1.25);
  }

  // ------------------------------------------------------------------
  // 10. WAY DOS HERMANAS (Tile 27) & GRAN HIPÓDROMO (Tile 29) & CONDEQUINTO (Tile 39) & ENTRENÚCLEOS (Tile 34)
  // ------------------------------------------------------------------
  // WAY Dos Hermanas
  {
    const g = new THREE.Group();
    g.add(box(1.5, 0.62, 0.9, new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5 }), 0, 0.31, 0));
    g.add(box(1.2, 0.35, 0.06, glassMat, 0, 0.26, 0.46));
    const signMat = new THREE.MeshStandardMaterial({
      map: createSignTexture('WAY DOS HERMANAS', '#0f172a', '#38bdf8', '#f59e0b'),
      emissive: 0x38bdf8, emissiveIntensity: 0.35
    });
    nightEmissives.push({ mat: signMat, day: 0.3, night: 1.4 });
    g.add(box(1.3, 0.28, 0.07, signMat, 0, 0.76, 0.38));
    mountOutsideTile(27, g, 1.25);
  }

  // Gran Hipódromo
  {
    const g = new THREE.Group();
    g.add(box(1.5, 0.1, 1.0, new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.9 }), 0, 0.05, 0));
    g.add(box(1.3, 0.52, 0.45, stuccoMat, 0, 0.35, -0.22));
    const awning = box(1.42, 0.08, 0.65, new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }), 0, 0.74, -0.05);
    awning.rotation.x = -0.18;
    g.add(awning);
    mountOutsideTile(29, g, 1.22);
  }

  // Entrenúcleos (Modern Residential Towers)
  {
    const g = new THREE.Group();
    const modernMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 });
    g.add(box(0.65, 1.55, 0.65, modernMat, -0.35, 0.78, 0));
    g.add(box(0.58, 1.15, 0.58, modernMat, 0.38, 0.58, 0.08));
    g.add(box(0.68, 0.18, 0.68, windowLitMat, -0.35, 1.25, 0));
    g.add(box(0.68, 0.18, 0.68, windowLitMat, -0.35, 0.85, 0));
    g.add(box(0.60, 0.16, 0.60, windowLitMat, 0.38, 0.85, 0.08));
    mountOutsideTile(34, g, 1.25);
  }

  // Condequinto (Luxury Andalusian Villa + Turquoise Pool)
  {
    const g = new THREE.Group();
    g.add(box(1.7, 0.08, 1.2, new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.9 }), 0, 0.04, 0));
    g.add(box(1.05, 0.65, 0.72, stuccoMat, -0.22, 0.38, -0.15));
    g.add(box(1.12, 0.12, 0.78, terracottaMat, -0.22, 0.74, -0.15));
    g.add(box(0.45, 0.25, 0.05, windowLitMat, -0.22, 0.38, 0.22));
    // Glowing Pool
    const pool = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.06, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.35, roughness: 0.1 })
    );
    pool.position.set(0.52, 0.08, 0.1);
    g.add(pool);
    g.add(createTree(0.65, true).translateX(-0.72).translateZ(0.35));
    mountOutsideTile(39, g, 1.28);
  }

  // Utilities: Luz Nazarena (Tile 12) & Agua Emasesa (Tile 28)
  {
    const gLuz = new THREE.Group();
    gLuz.add(cyl(0.05, 0.12, 1.35, 6, darkMetal, 0, 0.68, 0));
    gLuz.add(box(0.7, 0.06, 0.06, darkMetal, 0, 1.15, 0));
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 1.2 }));
    bulb.position.set(0, 1.44, 0);
    gLuz.add(bulb);
    nightEmissives.push({ mat: bulb.material, day: 0.6, night: 2.5 });
    mountOutsideTile(12, gLuz, 1.15);

    const gAgua = new THREE.Group();
    gAgua.add(cyl(0.08, 0.14, 0.7, 8, darkMetal, 0, 0.35, 0));
    gAgua.add(cyl(0.42, 0.38, 0.52, 14, new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35 }), 0, 0.92, 0));
    gAgua.add(new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.24, 14), darkMetal).translateY(1.3));
    mountOutsideTile(28, gAgua, 1.15);
  }

  // Ambient Andalusian neighborhood scenery (trees & cozy white houses around remaining edges)
  const scenicTiles = [1, 3, 6, 9, 11, 14, 16, 18, 21, 23, 31, 32, 37];
  scenicTiles.forEach((id, idx) => {
    const g = new THREE.Group();
    if (idx % 2 === 0) {
      g.add(createTree(0.75 + (idx % 3) * 0.12, idx % 4 === 0));
    } else {
      const h = 0.45 + (idx % 3) * 0.14;
      g.add(box(0.65, h, 0.52, stuccoMat, 0, h / 2, 0));
      const roof = shadow(new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.24, 4), terracottaMat));
      roof.rotation.y = Math.PI / 4;
      roof.position.set(0, h + 0.12, 0);
      g.add(roof);
      g.add(box(0.18, 0.18, 0.04, windowLitMat, 0, h * 0.55, 0.27));
    }
    mountOutsideTile(id, g, 1.18);
  });

  // ------------------------------------------------------------------
  // 11. CENTER COURTYARD: 4 Orange Trees + 4 Warm Andalusian Streetlamps + Card Decks
  // ------------------------------------------------------------------
  const lampBulbMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfbbf24, emissiveIntensity: 0.4 });
  nightEmissives.push({ mat: lampBulbMat, day: 0.2, night: 2.8 });

  const corners = [[-3.8, -3.8], [3.8, -3.8], [-3.8, 3.8], [3.8, 3.8]];
  corners.forEach(([cx, cz]) => {
    const tree = createTree(0.88, true);
    tree.position.set(cx, 0.15, cz);
    landmarksGroup.add(tree);

    // Classic streetlamp next to tree
    const lamp = new THREE.Group();
    lamp.position.set(cx * 0.78, 0.15, cz * 0.78);
    lamp.add(cyl(0.035, 0.055, 1.05, 8, darkMetal, 0, 0.52, 0));
    lamp.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), lampBulbMat).translateY(1.08));
    landmarksGroup.add(lamp);
  });

  // Physical 3D Card Decks (Caja Nazarena & Suerte) aligned cleanly in bottom corners
  const chestDeck = box(1.2, 0.22, 0.76, new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55 }), -3.15, 0.27, 2.95);
  chestDeck.rotation.y = 0.42;
  landmarksGroup.add(chestDeck);

  const chanceDeck = box(1.2, 0.22, 0.76, new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.55 }), 3.15, 0.27, 2.95);
  chanceDeck.rotation.y = -0.42;
  landmarksGroup.add(chanceDeck);
}
