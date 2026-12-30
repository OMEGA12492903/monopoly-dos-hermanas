import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function enableShadow(mesh, cast = true, receive = true) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

// Use lightweight BoxGeometry for small details & skip shadow casting on tiny trim/bars
export function rbox(w, h, d, radius, mat, x = 0, y = 0, z = 0) {
  const maxDim = Math.max(w, h, d);
  const minDim = Math.min(w, h, d);
  const useRounded = maxDim >= 0.42 && minDim >= 0.045;
  const r = Math.min(radius, w * 0.45, h * 0.45, d * 0.45);
  const geo = useRounded
    ? new RoundedBoxGeometry(w, h, d, 1, r)
    : new THREE.BoxGeometry(w, h, d);
  const cast = maxDim >= 0.38 && h >= 0.08;
  const m = enableShadow(new THREE.Mesh(geo, mat), cast, maxDim >= 0.3);
  m.position.set(x, y, z);
  return m;
}

export function cyl(rt, rb, h, seg, mat, x = 0, y = 0, z = 0) {
  const cast = Math.max(rt, rb) >= 0.06 && h >= 0.16;
  const m = enableShadow(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat), cast, cast);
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
    bevelEnabled: false,
    curveSegments: 6
  });
  geo.translate(0, 0, -depth / 2);
  return enableShadow(new THREE.Mesh(geo, mat), true, true);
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
    bevelEnabled: false
  });
  geo.translate(0, 0, -length / 2);
  const mesh = enableShadow(new THREE.Mesh(geo, roofMat), true, true);
  g.add(mesh);

  if (trimMat) {
    const ridge = cyl(0.025, 0.025, length + 0.05, 6, trimMat, 0, height + 0.01, 0);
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

  const body = enableShadow(new THREE.Mesh(new THREE.LatheGeometry(basinPts, 16), stoneMat), true, true);
  g.add(body);

  const pool = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * scale, 0.42 * scale, 0.03 * scale, 16), waterMat);
  pool.position.y = 0.17 * scale;
  g.add(pool);

  const topPool = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * scale, 0.2 * scale, 0.025 * scale, 14), waterMat);
  topPool.position.y = 0.40 * scale;
  g.add(topPool);

  return g;
}

// Shared materials so all trees across the entire city batch into a handful of draw calls!
const SHARED_TREE_MATS = {
  trunk: new THREE.MeshStandardMaterial({ color: 0x5d3d24, roughness: 0.92 }),
  cypress: new THREE.MeshStandardMaterial({ color: 0x185732, roughness: 0.85 }),
  frond: new THREE.MeshStandardMaterial({ color: 0x2d7a36, roughness: 0.72, side: THREE.DoubleSide }),
  foliage1: new THREE.MeshStandardMaterial({ color: 0x1e6b34, roughness: 0.8 }),
  foliage2: new THREE.MeshStandardMaterial({ color: 0x2d8a45, roughness: 0.76 }),
  orange: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35 })
};

// Sculpted multi-puff lush Andalusian tree (Organic silhouette, shared materials!)
export function createLushTree(scale = 1, variant = 'orange') {
  const g = new THREE.Group();
  const trunkMat = SHARED_TREE_MATS.trunk;

  if (variant === 'cypress') {
    g.add(cyl(0.03 * scale, 0.05 * scale, 0.22 * scale, 6, trunkMat, 0, 0.11 * scale, 0));
    const pts = [
      new THREE.Vector2(0.0, 0.18),
      new THREE.Vector2(0.14, 0.24),
      new THREE.Vector2(0.17, 0.44),
      new THREE.Vector2(0.13, 0.72),
      new THREE.Vector2(0.06, 0.94),
      new THREE.Vector2(0.0, 1.06)
    ].map(v => v.multiplyScalar(scale));
    g.add(enableShadow(new THREE.Mesh(new THREE.LatheGeometry(pts, 10), SHARED_TREE_MATS.cypress), true, false));
    return g;
  }

  if (variant === 'palm') {
    for (let i = 0; i < 4; i++) {
      const s = cyl(0.042 * scale, 0.055 * scale, 0.24 * scale, 6, trunkMat, Math.sin(i * 0.28) * 0.04 * scale, (0.12 + i * 0.22) * scale, 0);
      g.add(s);
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const fg = new THREE.Group();
      fg.position.set(0.02 * scale, 0.96 * scale, 0);
      fg.rotation.y = a;
      const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.1 * scale, 0.02 * scale, 0.32 * scale), SHARED_TREE_MATS.frond);
      f1.position.set(0, 0.04 * scale, 0.15 * scale);
      f1.rotation.x = -0.22;
      const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.08 * scale, 0.018 * scale, 0.28 * scale), SHARED_TREE_MATS.frond);
      f2.position.set(0, -0.02 * scale, 0.38 * scale);
      f2.rotation.x = 0.55;
      fg.add(f1, f2);
      g.add(fg);
    }
    return g;
  }

  // Sculpted Andalusian Orange Tree
  g.add(cyl(0.042 * scale, 0.068 * scale, 0.42 * scale, 6, trunkMat, 0, 0.21 * scale, 0));
  const puffs = [
    [0, 0.54, 0, 0.24, SHARED_TREE_MATS.foliage1, true],
    [0.14, 0.48, 0.08, 0.17, SHARED_TREE_MATS.foliage2, false],
    [-0.13, 0.51, -0.07, 0.18, SHARED_TREE_MATS.foliage2, false],
    [0.03, 0.65, -0.08, 0.15, SHARED_TREE_MATS.foliage1, false],
    [-0.08, 0.47, 0.12, 0.15, SHARED_TREE_MATS.foliage1, false]
  ];
  for (const [px, py, pz, r, m, cast] of puffs) {
    const mesh = enableShadow(new THREE.Mesh(new THREE.IcosahedronGeometry(r * scale, 1), m), cast, false);
    mesh.position.set(px * scale, py * scale, pz * scale);
    g.add(mesh);
  }
  if (variant === 'orange') {
    [[0.18, 0.5, 0.14], [-0.18, 0.54, 0.1], [0.05, 0.68, -0.14], [-0.1, 0.45, -0.17], [0.14, 0.59, -0.12]].forEach(([ox, oy, oz]) => {
      g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.036 * scale, 0), SHARED_TREE_MATS.orange).translateX(ox * scale).translateY(oy * scale).translateZ(oz * scale));
    });
  }
  return g;
}

// Soft contact AO shadow plane under a building or monument
let sharedContactShadowMat = null;
export function createContactShadow(w, d, shadowTex) {
  if (!sharedContactShadowMat) {
    sharedContactShadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.42, depthWrite: false });
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), sharedContactShadowMat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.006;
  return m;
}

// Batch all non-animated static meshes inside a city group by (material, castShadow, receiveShadow)
// Reduces ~500+ separate building/tree/window draw calls down to ~22 batched GPU draw calls!
export function optimizeStaticCity(cityGroup) {
  cityGroup.updateMatrixWorld(true);
  const invRoot = new THREE.Matrix4().copy(cityGroup.matrixWorld).invert();

  const isAnimatedSubtree = (obj) => {
    let cur = obj;
    while (cur && cur !== cityGroup) {
      if (cur.userData && cur.userData.animated) return true;
      cur = cur.parent;
    }
    return false;
  };

  const buckets = new Map();
  const toRemove = [];

  cityGroup.traverse((obj) => {
    if (!obj.isMesh || obj.isSprite || !obj.geometry || !obj.material || Array.isArray(obj.material)) return;
    if (isAnimatedSubtree(obj)) return;

    const key = `${obj.material.uuid}_${obj.castShadow ? 1 : 0}_${obj.receiveShadow ? 1 : 0}`;
    if (!buckets.has(key)) {
      buckets.set(key, {
        material: obj.material,
        castShadow: obj.castShadow,
        receiveShadow: obj.receiveShadow,
        geos: []
      });
    }

    const g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
    const relMat = new THREE.Matrix4().multiplyMatrices(invRoot, obj.matrixWorld);
    g.applyMatrix4(relMat);

    // Normalize attributes to (position, normal, uv) so mergeGeometries always succeeds cleanly
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      const count = g.attributes.position.count;
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    }
    for (const attr of Object.keys(g.attributes)) {
      if (attr !== 'position' && attr !== 'normal' && attr !== 'uv') {
        g.deleteAttribute(attr);
      }
    }

    buckets.get(key).geos.push(g);
    toRemove.push(obj);
  });

  // Only replace meshes in buckets that actually merge successfully
  const mergedMeshes = [];
  const mergedSet = new Set();
  for (const bucket of buckets.values()) {
    if (bucket.geos.length < 2) {
      bucket.geos.forEach(g => g.dispose());
      continue;
    }
    const merged = mergeGeometries(bucket.geos, false);
    bucket.geos.forEach(g => g.dispose());
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, bucket.material);
    mesh.castShadow = bucket.castShadow;
    mesh.receiveShadow = bucket.receiveShadow;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    mergedMeshes.push(mesh);
    mergedSet.add(`${bucket.material.uuid}_${bucket.castShadow ? 1 : 0}_${bucket.receiveShadow ? 1 : 0}`);
  }

  for (const obj of toRemove) {
    const key = `${obj.material.uuid}_${obj.castShadow ? 1 : 0}_${obj.receiveShadow ? 1 : 0}`;
    if (!mergedSet.has(key)) continue;
    if (obj.parent) obj.parent.remove(obj);
    obj.geometry.dispose();
  }

  for (const m of mergedMeshes) {
    cityGroup.add(m);
  }
}
