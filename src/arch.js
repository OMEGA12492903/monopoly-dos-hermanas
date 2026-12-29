import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export function enableShadow(mesh, cast = true, receive = true) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

export function rbox(w, h, d, radius, mat, x = 0, y = 0, z = 0) {
  const r = Math.min(radius, w * 0.45, h * 0.45, d * 0.45);
  const geo = new RoundedBoxGeometry(w, h, d, 1, r);
  const m = enableShadow(new THREE.Mesh(geo, mat));
  m.position.set(x, y, z);
  return m;
}

export function cyl(rt, rb, h, seg, mat, x = 0, y = 0, z = 0) {
  const m = enableShadow(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat));
  m.position.set(x, y, z);
  return m;
}

// Real extruded Andalusian facade wall with genuine hollow semicircular arch openings!
export function createArchedWall(width, height, depth, numArches, mat, archHeightRatio = 0.68) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(width / 2, height);
  shape.lineTo(-width / 2, height);
  shape.closePath();

  const slotW = width / numArches;
  const archW = slotW * 0.62;
  const r = archW / 2;
  const archTop = height * archHeightRatio;
  const rectH = Math.max(0.04, archTop - r);

  for (let i = 0; i < numArches; i++) {
    const cx = -width / 2 + slotW * (i + 0.5);
    const hole = new THREE.Path();
    hole.moveTo(cx - r, 0.01);
    hole.lineTo(cx - r, rectH);
    hole.absarc(cx, rectH, r, Math.PI, 0, true);
    hole.lineTo(cx + r, 0.01);
    hole.closePath();
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 1,
    curveSegments: 8
  });
  geo.translate(0, 0, -depth / 2);
  return enableShadow(new THREE.Mesh(geo, mat));
}

// Real extruded pitched gable roof with ridge cap & overhanging eaves
export function createGableRoof(width, length, height, roofMat, trimMat = null) {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(0, height);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: length,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 1
  });
  geo.translate(0, 0, -length / 2);
  const mesh = enableShadow(new THREE.Mesh(geo, roofMat));
  g.add(mesh);

  if (trimMat) {
    const ridge = cyl(0.025, 0.025, length + 0.05, 8, trimMat, 0, height + 0.01, 0);
    ridge.rotation.x = Math.PI / 2;
    g.add(ridge);
  }
  return g;
}

// Real smoothly turned classical Andalusian stone fountain via LatheGeometry
export function createLatheFountain(stoneMat, waterMat, scale = 1) {
  const g = new THREE.Group();
  const basinPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.50, 0.07),
    new THREE.Vector2(0.48, 0.16),
    new THREE.Vector2(0.52, 0.21),
    new THREE.Vector2(0.43, 0.21),
    new THREE.Vector2(0.40, 0.08),
    new THREE.Vector2(0.14, 0.08),
    new THREE.Vector2(0.10, 0.30),
    new THREE.Vector2(0.24, 0.36),
    new THREE.Vector2(0.26, 0.42),
    new THREE.Vector2(0.19, 0.42),
    new THREE.Vector2(0.06, 0.37),
    new THREE.Vector2(0.05, 0.56),
    new THREE.Vector2(0.0, 0.60)
  ].map(v => v.multiplyScalar(scale));

  const body = enableShadow(new THREE.Mesh(new THREE.LatheGeometry(basinPts, 24), stoneMat));
  g.add(body);

  const pool = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * scale, 0.42 * scale, 0.03 * scale, 24), waterMat);
  pool.position.y = 0.17 * scale;
  g.add(pool);

  const topPool = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * scale, 0.2 * scale, 0.025 * scale, 18), waterMat);
  topPool.position.y = 0.40 * scale;
  g.add(topPool);

  return g;
}

// Sculpted multi-puff lush Andalusian tree (Organic silhouette, not a geometric cone/ball)
export function createLushTree(scale = 1, variant = 'orange') {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5d3d24, roughness: 0.92 });

  if (variant === 'cypress') {
    g.add(cyl(0.03 * scale, 0.05 * scale, 0.22 * scale, 8, trunkMat, 0, 0.11 * scale, 0));
    const cMat = new THREE.MeshStandardMaterial({ color: 0x185732, roughness: 0.85 });
    const pts = [
      new THREE.Vector2(0.0, 0.18),
      new THREE.Vector2(0.14, 0.24),
      new THREE.Vector2(0.17, 0.44),
      new THREE.Vector2(0.13, 0.72),
      new THREE.Vector2(0.06, 0.94),
      new THREE.Vector2(0.0, 1.06)
    ].map(v => v.multiplyScalar(scale));
    g.add(enableShadow(new THREE.Mesh(new THREE.LatheGeometry(pts, 12), cMat)));
    return g;
  }

  if (variant === 'palm') {
    for (let i = 0; i < 5; i++) {
      const s = cyl(0.042 * scale, 0.055 * scale, 0.2 * scale, 8, trunkMat, Math.sin(i * 0.24) * 0.04 * scale, (0.1 + i * 0.18) * scale, 0);
      g.add(s);
    }
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x2d7a36, roughness: 0.72, side: THREE.DoubleSide });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const fg = new THREE.Group();
      fg.position.set(0.02 * scale, 0.96 * scale, 0);
      fg.rotation.y = a;
      const f1 = enableShadow(new THREE.Mesh(new THREE.BoxGeometry(0.1 * scale, 0.02 * scale, 0.32 * scale), frondMat));
      f1.position.set(0, 0.04 * scale, 0.15 * scale);
      f1.rotation.x = -0.22;
      const f2 = enableShadow(new THREE.Mesh(new THREE.BoxGeometry(0.08 * scale, 0.018 * scale, 0.28 * scale), frondMat));
      f2.position.set(0, -0.02 * scale, 0.38 * scale);
      f2.rotation.x = 0.55;
      fg.add(f1, f2);
      g.add(fg);
    }
    return g;
  }

  // Sculpted Andalusian Orange Tree
  g.add(cyl(0.042 * scale, 0.068 * scale, 0.42 * scale, 8, trunkMat, 0, 0.21 * scale, 0));
  const m1 = new THREE.MeshStandardMaterial({ color: 0x1e6b34, roughness: 0.8 });
  const m2 = new THREE.MeshStandardMaterial({ color: 0x2d8a45, roughness: 0.76 });
  const puffs = [
    [0, 0.54, 0, 0.24, m1],
    [0.14, 0.48, 0.08, 0.17, m2],
    [-0.13, 0.51, -0.07, 0.18, m2],
    [0.03, 0.65, -0.08, 0.15, m1],
    [-0.08, 0.47, 0.12, 0.15, m1]
  ];
  for (const [px, py, pz, r, m] of puffs) {
    const mesh = enableShadow(new THREE.Mesh(new THREE.IcosahedronGeometry(r * scale, 1), m));
    mesh.position.set(px * scale, py * scale, pz * scale);
    g.add(mesh);
  }
  if (variant === 'orange') {
    const oMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35 });
    [[0.18, 0.5, 0.14], [-0.18, 0.54, 0.1], [0.05, 0.68, -0.14], [-0.1, 0.45, -0.17], [0.14, 0.59, -0.12]].forEach(([ox, oy, oz]) => {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.036 * scale, 7, 7), oMat).translateX(ox * scale).translateY(oy * scale).translateZ(oz * scale));
    });
  }
  return g;
}

// Soft contact AO shadow plane under a building or monument
export function createContactShadow(w, d, shadowTex) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.42, depthWrite: false })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.006;
  return m;
}
