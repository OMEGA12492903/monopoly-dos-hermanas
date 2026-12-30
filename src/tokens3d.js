import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TOKEN_CATALOG } from './data.js';

function markShared(resource) {
  resource.userData.shared = true;
  return resource;
}

// Shared lightweight PBR materials so all Monopoly figurines reuse GPU shaders & textures
const MAT_PEWTER = markShared(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.86, roughness: 0.20 }));
const MAT_PEWTER_BRIGHT = markShared(new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.90, roughness: 0.16 }));
const MAT_PEWTER_DARK = markShared(new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.78, roughness: 0.34 }));
const MAT_CHARCOAL = markShared(new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.35, roughness: 0.62 }));
const MAT_GOLD = markShared(new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.90, roughness: 0.16 }));
const MAT_BEAK = markShared(new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.22, roughness: 0.34 }));
const MAT_WHITE = markShared(new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.12, roughness: 0.30 }));
const MAT_GLASS = markShared(new THREE.MeshStandardMaterial({ color: 0x93c5fd, metalness: 0.78, roughness: 0.12 }));
const MAT_OLIVE = markShared(new THREE.MeshStandardMaterial({ color: 0x4d7c0f, metalness: 0.15, roughness: 0.18 }));
const MAT_PIMIENTO = markShared(new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.08, roughness: 0.28 }));
const MAT_LEAF = markShared(new THREE.MeshStandardMaterial({ color: 0x22c55e, metalness: 0.08, roughness: 0.38 }));
const MAT_DISCO = markShared(new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1.0, roughness: 0.05, emissive: 0x7c3aed, emissiveIntensity: 0.35 }));

// Shared base geometries reused across all tokens
const GEO_PEDESTAL = markShared(new THREE.CylinderGeometry(0.23, 0.27, 0.075, 18));
const GEO_PEDESTAL_RIM = markShared(new THREE.TorusGeometry(0.232, 0.015, 6, 18));

// Helper to add a mesh cleanly
function part(parent, geo, mat, x = 0, y = 0, z = 0, opts = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (opts.rx) m.rotation.x = opts.rx;
  if (opts.ry) m.rotation.y = opts.ry;
  if (opts.rz) m.rotation.z = opts.rz;
  if (opts.sx || opts.sy || opts.sz) m.scale.set(opts.sx || 1, opts.sy || 1, opts.sz || 1);
  if (opts.shadow) m.castShadow = true;
  if (opts.spin) m.userData.spin = true;
  parent.add(m);
  return m;
}

// Extruded pointed battleship hull geometry (cached once)
let SHIP_HULL_GEO = null;
function getShipHullGeo() {
  if (SHIP_HULL_GEO) return SHIP_HULL_GEO;
  const s = new THREE.Shape();
  s.moveTo(0, 0.27);        // sharp bow (+Z after rotation)
  s.lineTo(0.085, 0.11);
  s.lineTo(0.095, -0.14);
  s.lineTo(0.065, -0.24);
  s.lineTo(-0.065, -0.24);
  s.lineTo(-0.095, -0.14);
  s.lineTo(-0.085, 0.11);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.095, bevelEnabled: false });
  geo.rotateX(Math.PI / 2); // maps shape +Y -> +Z (bow forward) and depth -> -Y
  SHIP_HULL_GEO = markShared(geo);
  return geo;
}

/**
 * Builds a sculpted 3D Monopoly-style metallic pewter figurine mounted on a
 * player-colored Monopoly Plus medallion pedestal (front faces +Z).
 */
export function createMonopolyTokenMesh(tokenIdx, colorHex) {
  const def = TOKEN_CATALOG[tokenIdx] || TOKEN_CATALOG[0];
  const g = new THREE.Group();

  const colorMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: 0.45,
    roughness: 0.24
  });

  // Color-coded Monopoly Plus base pedestal + polished silver rim
  part(g, GEO_PEDESTAL, colorMat, 0, 0.038, 0, { shadow: true });
  part(g, GEO_PEDESTAL_RIM, MAT_PEWTER_BRIGHT, 0, 0.075, 0, { rx: Math.PI / 2 });

  const id = def.id;

  if (id === 'tophat') {
    // Classic Monopoly Top Hat: wide oval brim, player-color satin ribbon, tall flared silk crown
    part(g, new THREE.CylinderGeometry(0.255, 0.265, 0.028, 18), MAT_PEWTER, 0, 0.095, 0, { sx: 0.96, sz: 1.08, shadow: true });
    part(g, new THREE.TorusGeometry(0.248, 0.018, 6, 18), MAT_PEWTER_BRIGHT, 0, 0.108, 0, { rx: Math.PI / 2, sx: 0.96, sy: 1.08 });
    // Satin ribbon band in player color + tiny gold buckle
    part(g, new THREE.CylinderGeometry(0.162, 0.158, 0.068, 16), colorMat, 0, 0.142, 0);
    part(g, new THREE.BoxGeometry(0.055, 0.042, 0.022), MAT_GOLD, 0, 0.142, 0.162);
    // Tall flared crown
    part(g, new THREE.CylinderGeometry(0.195, 0.154, 0.28, 16), MAT_PEWTER, 0, 0.305, 0, { shadow: true });
    part(g, new THREE.TorusGeometry(0.190, 0.013, 6, 16), MAT_PEWTER_BRIGHT, 0, 0.445, 0, { rx: Math.PI / 2 });
    part(g, new THREE.CylinderGeometry(0.17, 0.17, 0.012, 16), MAT_PEWTER_DARK, 0, 0.446, 0);

  } else if (id === 'dog') {
    // Classic Monopoly Scottish Terrier (Scottie Dog) facing +Z
    part(g, new RoundedBoxGeometry(0.165, 0.145, 0.28, 2, 0.038), MAT_PEWTER, 0, 0.225, -0.02, { shadow: true });
    // 4 sturdy terrier legs
    const legGeo = new THREE.CylinderGeometry(0.034, 0.030, 0.115, 8);
    [[-0.054, 0.08], [0.054, 0.08], [-0.054, -0.11], [0.054, -0.11]].forEach(([lx, lz]) => {
      part(g, legGeo, MAT_PEWTER, lx, 0.132, lz);
    });
    // Neck + player-color collar + gold dog tag
    part(g, new THREE.CylinderGeometry(0.058, 0.068, 0.09, 10), MAT_PEWTER, 0, 0.30, 0.095, { rx: 0.25 });
    part(g, new THREE.TorusGeometry(0.066, 0.018, 6, 12), colorMat, 0, 0.295, 0.10, { rx: Math.PI / 2 + 0.22 });
    part(g, new THREE.SphereGeometry(0.022, 8, 6), MAT_GOLD, 0, 0.27, 0.165);
    // Boxy Scottie head + bearded snout + black nose
    part(g, new RoundedBoxGeometry(0.13, 0.125, 0.135, 2, 0.028), MAT_PEWTER, 0, 0.375, 0.12, { shadow: true });
    part(g, new RoundedBoxGeometry(0.088, 0.088, 0.135, 2, 0.024), MAT_PEWTER_BRIGHT, 0, 0.352, 0.215);
    part(g, new THREE.BoxGeometry(0.075, 0.042, 0.085), MAT_PEWTER_DARK, 0, 0.302, 0.205);
    part(g, new THREE.SphereGeometry(0.022, 8, 6), MAT_CHARCOAL, 0, 0.376, 0.285);
    // Two pointed perky Scottie ears
    const earGeo = new THREE.ConeGeometry(0.036, 0.095, 4);
    part(g, earGeo, MAT_PEWTER_BRIGHT, -0.046, 0.468, 0.105, { rz: 0.14 });
    part(g, earGeo, MAT_PEWTER_BRIGHT, 0.046, 0.468, 0.105, { rz: -0.14 });
    // Upright perky terrier tail
    part(g, new THREE.ConeGeometry(0.032, 0.13, 6), MAT_PEWTER_BRIGHT, 0, 0.325, -0.165, { rx: -0.28 });

  } else if (id === 'car') {
    // Classic Monopoly Vintage Race Car / Roadster facing +Z
    part(g, new RoundedBoxGeometry(0.195, 0.09, 0.43, 2, 0.024), MAT_PEWTER, 0, 0.165, 0, { shadow: true });
    // Tapered front engine hood + radiator grille
    part(g, new RoundedBoxGeometry(0.148, 0.085, 0.205, 2, 0.022), MAT_PEWTER_BRIGHT, 0, 0.215, 0.10);
    part(g, new THREE.BoxGeometry(0.11, 0.078, 0.022), MAT_PEWTER_DARK, 0, 0.195, 0.212);
    // Player-color racing stripe down hood & tail
    part(g, new THREE.BoxGeometry(0.046, 0.014, 0.39), colorMat, 0, 0.260, 0.01);
    // Rounded roadster boat-tail + recessed cockpit + angled windshield
    part(g, new THREE.SphereGeometry(0.092, 10, 8), MAT_PEWTER, 0, 0.205, -0.135, { sx: 1.0, sy: 0.85, sz: 1.25 });
    part(g, new THREE.BoxGeometry(0.135, 0.048, 0.125), MAT_CHARCOAL, 0, 0.212, -0.025);
    part(g, new THREE.BoxGeometry(0.148, 0.075, 0.016), MAT_GLASS, 0, 0.275, 0.032, { rx: -0.45 });
    // Twin brass headlights
    const lampGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.032, 8);
    part(g, lampGeo, MAT_GOLD, -0.068, 0.205, 0.205, { rx: Math.PI / 2 });
    part(g, lampGeo, MAT_GOLD, 0.068, 0.205, 0.205, { rx: Math.PI / 2 });
    // 4 vintage spoked wheels (tires + bright rims)
    const tireGeo = new THREE.CylinderGeometry(0.062, 0.062, 0.046, 12);
    const hubGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.052, 10);
    [[-0.12, 0.135], [0.12, 0.135], [-0.12, -0.135], [0.12, -0.135]].forEach(([wx, wz]) => {
      part(g, tireGeo, MAT_CHARCOAL, wx, 0.136, wz, { rz: Math.PI / 2 });
      part(g, hubGeo, MAT_PEWTER_BRIGHT, wx, 0.136, wz, { rz: Math.PI / 2 });
    });

  } else if (id === 'ship') {
    // Classic Monopoly Battleship facing +Z (sharp bow at +Z)
    part(g, getShipHullGeo(), MAT_PEWTER, 0, 0.185, 0, { shadow: true });
    // Player-color waterline band along sides
    part(g, new THREE.BoxGeometry(0.194, 0.024, 0.28), colorMat, 0, 0.115, -0.02);
    // Stepped deck superstructure & bridge tower
    part(g, new THREE.BoxGeometry(0.118, 0.078, 0.19), MAT_PEWTER_BRIGHT, 0, 0.222, -0.015, { shadow: true });
    part(g, new THREE.BoxGeometry(0.085, 0.072, 0.095), MAT_PEWTER, 0, 0.292, 0.02);
    // Mast + radar crossbar
    part(g, new THREE.CylinderGeometry(0.008, 0.012, 0.15, 6), MAT_PEWTER_DARK, 0, 0.39, 0.03);
    part(g, new THREE.BoxGeometry(0.085, 0.010, 0.010), MAT_PEWTER_DARK, 0, 0.425, 0.03);
    // Two tilted naval smokestacks with player-color top bands
    const funnelGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.12, 10);
    const bandGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.026, 10);
    [-0.035, -0.105].forEach((fz) => {
      part(g, funnelGeo, MAT_PEWTER_DARK, 0, 0.315, fz, { rx: -0.16 });
      part(g, bandGeo, colorMat, 0, 0.355, fz - 0.007, { rx: -0.16 });
    });
    // Bow & stern main gun turrets with twin barrels
    const turretGeo = new THREE.CylinderGeometry(0.036, 0.042, 0.036, 8);
    const barrelGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.095, 6);
    part(g, turretGeo, MAT_PEWTER_DARK, 0, 0.205, 0.135);
    part(g, barrelGeo, MAT_CHARCOAL, -0.012, 0.215, 0.185, { rx: Math.PI / 2 - 0.15 });
    part(g, barrelGeo, MAT_CHARCOAL, 0.012, 0.215, 0.185, { rx: Math.PI / 2 - 0.15 });
    part(g, turretGeo, MAT_PEWTER_DARK, 0, 0.205, -0.16);
    part(g, barrelGeo, MAT_CHARCOAL, 0, 0.215, -0.205, { rx: Math.PI / 2 + 0.15 });

  } else if (id === 'boot') {
    // Classic Monopoly Old Boot (toe pointing +Z)
    // Chunky sole + raised heel
    part(g, new RoundedBoxGeometry(0.165, 0.042, 0.35, 2, 0.014), MAT_PEWTER_DARK, 0, 0.10, 0.015);
    part(g, new THREE.BoxGeometry(0.152, 0.048, 0.12), MAT_CHARCOAL, 0, 0.102, -0.10);
    // Rounded toe box + arched instep
    part(g, new THREE.SphereGeometry(0.092, 10, 8), MAT_PEWTER_BRIGHT, 0, 0.162, 0.088, { sx: 0.94, sy: 0.82, sz: 1.32, shadow: true });
    part(g, new RoundedBoxGeometry(0.145, 0.115, 0.18, 2, 0.032), MAT_PEWTER, 0, 0.175, -0.025);
    // Tall ankle shaft
    part(g, new THREE.CylinderGeometry(0.082, 0.074, 0.245, 12), MAT_PEWTER, 0, 0.312, -0.062, { rx: -0.08, shadow: true });
    // Player-color leather cuff around boot top
    part(g, new THREE.TorusGeometry(0.082, 0.022, 6, 12), colorMat, 0, 0.428, -0.072, { rx: Math.PI / 2 - 0.08 });
    // Crisp metallic lace cross-bars on front tongue
    const laceGeo = new THREE.BoxGeometry(0.062, 0.014, 0.018);
    [0.23, 0.28, 0.33].forEach((ly, idx) => {
      part(g, laceGeo, MAT_GOLD, 0, ly, 0.028 - idx * 0.008);
    });

  } else if (id === 'thimble') {
    // Classic Monopoly Silver Thimble
    // Flared rolled bottom rim + player-color decorative enamel ring
    part(g, new THREE.TorusGeometry(0.152, 0.022, 6, 18), MAT_PEWTER_BRIGHT, 0, 0.098, 0, { rx: Math.PI / 2 });
    part(g, new THREE.CylinderGeometry(0.145, 0.154, 0.048, 16), colorMat, 0, 0.132, 0);
    // Tapered metallic body + smooth domed top
    part(g, new THREE.CylinderGeometry(0.112, 0.145, 0.245, 16), MAT_PEWTER, 0, 0.275, 0, { shadow: true });
    part(g, new THREE.SphereGeometry(0.112, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), MAT_PEWTER_BRIGHT, 0, 0.395, 0);
    // Dimple texture rings around thimble body
    const dimpleGeo = new THREE.SphereGeometry(0.014, 6, 6);
    [[0.22, 0.138, 10], [0.30, 0.126, 9], [0.37, 0.114, 8]].forEach(([ry, rad, count], row) => {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + row * 0.3;
        part(g, dimpleGeo, MAT_PEWTER_DARK, Math.cos(a) * rad, ry, Math.sin(a) * rad);
      }
    });

  } else if (id === 'cat') {
    // Monopoly Plus Sitting Cat facing +Z
    part(g, new THREE.SphereGeometry(0.122, 12, 10), MAT_PEWTER, 0, 0.225, -0.02, { sx: 0.94, sy: 1.32, sz: 0.98, shadow: true });
    // Two neat front paws
    const pawGeo = new THREE.SphereGeometry(0.042, 8, 6);
    part(g, pawGeo, MAT_PEWTER_BRIGHT, -0.048, 0.105, 0.088, { sz: 1.25 });
    part(g, pawGeo, MAT_PEWTER_BRIGHT, 0.048, 0.105, 0.088, { sz: 1.25 });
    // Player-color collar + little gold bell
    part(g, new THREE.TorusGeometry(0.072, 0.018, 6, 12), colorMat, 0, 0.352, 0.01, { rx: Math.PI / 2 });
    part(g, new THREE.SphereGeometry(0.024, 8, 6), MAT_GOLD, 0, 0.338, 0.088);
    // Round head + cute snout + nose
    part(g, new THREE.SphereGeometry(0.095, 12, 10), MAT_PEWTER_BRIGHT, 0, 0.432, 0.025, { shadow: true });
    part(g, new THREE.SphereGeometry(0.024, 6, 6), MAT_CHARCOAL, 0, 0.422, 0.118, { sx: 1.1, sy: 0.8 });
    // Pointed cat ears
    const earGeo = new THREE.ConeGeometry(0.038, 0.095, 4);
    part(g, earGeo, MAT_PEWTER_BRIGHT, -0.056, 0.525, 0.018, { rz: 0.22 });
    part(g, earGeo, MAT_PEWTER_BRIGHT, 0.056, 0.525, 0.018, { rz: -0.22 });
    // Graceful curled tail wrapping around base
    part(g, new THREE.TorusGeometry(0.125, 0.022, 6, 14, Math.PI * 1.15), MAT_PEWTER_BRIGHT, 0.01, 0.135, -0.025, { rx: Math.PI / 2 - 0.18, rz: -0.4 });

  } else if (id === 'penguin') {
    // Classic Monopoly Penguin facing +Z
    part(g, new THREE.SphereGeometry(0.132, 12, 10), MAT_CHARCOAL, 0, 0.265, 0, { sx: 0.94, sy: 1.42, sz: 0.94, shadow: true });
    // Crisp white tuxedo belly patch
    part(g, new THREE.SphereGeometry(0.108, 10, 8), MAT_WHITE, 0, 0.245, 0.058, { sx: 0.84, sy: 1.24, sz: 0.62 });
    // Player-color cozy scarf around neck
    part(g, new THREE.TorusGeometry(0.084, 0.020, 6, 12), colorMat, 0, 0.392, 0.005, { rx: Math.PI / 2 });
    // Head + bright orange beak + eyes
    part(g, new THREE.SphereGeometry(0.092, 12, 10), MAT_CHARCOAL, 0, 0.455, 0.01, { shadow: true });
    part(g, new THREE.ConeGeometry(0.035, 0.095, 6), MAT_BEAK, 0, 0.445, 0.125, { rx: Math.PI / 2 });
    const eyeGeo = new THREE.SphereGeometry(0.016, 6, 6);
    part(g, eyeGeo, MAT_WHITE, -0.042, 0.478, 0.078);
    part(g, eyeGeo, MAT_WHITE, 0.042, 0.478, 0.078);
    // Angled flippers
    const flipGeo = new THREE.SphereGeometry(0.068, 8, 6);
    part(g, flipGeo, MAT_CHARCOAL, -0.132, 0.275, 0.01, { sx: 0.32, sy: 1.5, sz: 0.65, rz: 0.32 });
    part(g, flipGeo, MAT_CHARCOAL, 0.132, 0.275, 0.01, { sx: 0.32, sy: 1.5, sz: 0.65, rz: -0.32 });
    // Webbed orange feet
    const footGeo = new THREE.BoxGeometry(0.068, 0.025, 0.105);
    part(g, footGeo, MAT_BEAK, -0.056, 0.092, 0.055, { ry: 0.18 });
    part(g, footGeo, MAT_BEAK, 0.056, 0.092, 0.055, { ry: -0.18 });

  } else if (id === 'duck') {
    // Classic Monopoly Rubber Duck facing +Z
    part(g, new THREE.SphereGeometry(0.142, 12, 10), MAT_PEWTER, 0, 0.205, -0.015, { sx: 0.94, sy: 0.84, sz: 1.30, shadow: true });
    // Upturned cute tail
    part(g, new THREE.ConeGeometry(0.054, 0.115, 6), MAT_PEWTER_BRIGHT, 0, 0.265, -0.185, { rx: -0.78 });
    // Sculpted folded side wings
    const wingGeo = new THREE.SphereGeometry(0.078, 8, 6);
    part(g, wingGeo, MAT_PEWTER_BRIGHT, -0.132, 0.225, -0.01, { sx: 0.34, sy: 0.72, sz: 1.28, rz: -0.15 });
    part(g, wingGeo, MAT_PEWTER_BRIGHT, 0.132, 0.225, -0.01, { sx: 0.34, sy: 0.72, sz: 1.28, rz: 0.15 });
    // Player-color neck bow / ribbon
    part(g, new THREE.TorusGeometry(0.066, 0.018, 6, 12), colorMat, 0, 0.312, 0.078, { rx: Math.PI / 2 });
    // Round head + wide flat duck bill + glossy eyes
    part(g, new THREE.SphereGeometry(0.094, 12, 10), MAT_PEWTER_BRIGHT, 0, 0.392, 0.095, { shadow: true });
    part(g, new THREE.SphereGeometry(0.054, 10, 8), MAT_BEAK, 0, 0.374, 0.202, { sx: 1.16, sy: 0.44, sz: 1.32 });
    const eyeGeo = new THREE.SphereGeometry(0.015, 6, 6);
    part(g, eyeGeo, MAT_CHARCOAL, -0.052, 0.418, 0.162);
    part(g, eyeGeo, MAT_CHARCOAL, 0.052, 0.418, 0.162);

  } else if (id === 'dino') {
    // Classic Monopoly T-Rex facing +Z
    // Muscular hunched body
    part(g, new THREE.SphereGeometry(0.112, 10, 8), MAT_PEWTER, 0, 0.265, -0.01, { sx: 0.86, sy: 1.25, sz: 1.15, rx: 0.32, shadow: true });
    // Player-color dorsal crest plates along back/neck
    part(g, new THREE.BoxGeometry(0.032, 0.038, 0.12), colorMat, 0, 0.365, -0.04, { rx: 0.55 });
    // Counterbalancing muscular tail
    part(g, new THREE.ConeGeometry(0.072, 0.29, 8), MAT_PEWTER_BRIGHT, 0, 0.215, -0.195, { rx: -1.28 });
    // Strong hind legs & clawed feet
    const thighGeo = new THREE.SphereGeometry(0.062, 8, 6);
    const calfGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.11, 8);
    const clawGeo = new THREE.BoxGeometry(0.062, 0.024, 0.095);
    [-0.075, 0.075].forEach((lx) => {
      part(g, thighGeo, MAT_PEWTER_BRIGHT, lx, 0.20, -0.02, { sx: 0.72, sy: 1.22, sz: 1.05 });
      part(g, calfGeo, MAT_PEWTER_DARK, lx, 0.135, -0.015);
      part(g, clawGeo, MAT_PEWTER_BRIGHT, lx, 0.092, 0.018);
    });
    // Thick neck + unmistakable blocky T-Rex skull & jaw
    part(g, new THREE.CylinderGeometry(0.056, 0.072, 0.12, 8), MAT_PEWTER, 0, 0.375, 0.055, { rx: 0.35 });
    part(g, new RoundedBoxGeometry(0.125, 0.108, 0.205, 2, 0.024), MAT_PEWTER_BRIGHT, 0, 0.455, 0.125, { shadow: true });
    part(g, new THREE.BoxGeometry(0.096, 0.038, 0.155), MAT_PEWTER_DARK, 0, 0.388, 0.132, { rx: 0.14 });
    // Glossy eyes
    const eyeGeo = new THREE.SphereGeometry(0.015, 6, 6);
    part(g, eyeGeo, MAT_CHARCOAL, -0.062, 0.478, 0.145);
    part(g, eyeGeo, MAT_CHARCOAL, 0.062, 0.478, 0.145);
    // Tiny cute T-Rex forelimbs
    const armGeo = new THREE.BoxGeometry(0.026, 0.026, 0.082);
    part(g, armGeo, MAT_PEWTER_BRIGHT, -0.065, 0.305, 0.105, { rx: 0.35 });
    part(g, armGeo, MAT_PEWTER_BRIGHT, 0.065, 0.305, 0.105, { rx: 0.35 });

  } else if (id === 'olive') {
    // Aceituna Gordal Nazarena (Dos Hermanas signature figurine!)
    part(g, new THREE.SphereGeometry(0.175, 16, 12), MAT_OLIVE, 0, 0.295, 0, { sx: 0.88, sy: 1.24, sz: 0.88, shadow: true });
    part(g, new THREE.SphereGeometry(0.062, 10, 8), MAT_PIMIENTO, 0, 0.475, 0.045);
    part(g, new THREE.SphereGeometry(0.072, 8, 6), MAT_LEAF, 0.075, 0.495, -0.02, { sx: 1.15, sy: 0.24, sz: 0.56, rz: -0.35 });

  } else {
    // Bola Disco (Club Kristal / La B3) mounted on a sleek chrome collector stand
    part(g, new THREE.CylinderGeometry(0.022, 0.032, 0.08, 8), MAT_PEWTER_BRIGHT, 0, 0.115, 0);
    part(g, new THREE.IcosahedronGeometry(0.195, 1), MAT_DISCO, 0, 0.325, 0, { shadow: true, spin: true });
    part(g, new THREE.TorusGeometry(0.228, 0.014, 6, 20, Math.PI * 1.2), MAT_PEWTER_BRIGHT, 0, 0.325, 0, { rz: -Math.PI * 0.6 });
  }

  return g;
}
