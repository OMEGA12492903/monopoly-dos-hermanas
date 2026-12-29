import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TILES, TOKEN_CATALOG } from './data.js';
import {
  createTileTexture,
  createCenterBoardTexture,
  createWoodTexture,
  createDieFaceTexture,
  createSkyTexture,
  createAsphaltRoadTexture,
  createCobbleTexture
} from './textures.js';
import { buildAllLandmarks } from './landmarks.js';

const TILE_W = 1.1;
const CORNER_S = 1.65;
const TILE_D = 1.65;
const BOARD_SIZE = 2 * CORNER_S + 9 * TILE_W; // 13.2
const HALF = BOARD_SIZE / 2; // 6.6
const RING_COORD = HALF - CORNER_S / 2; // 5.775
const BOARD_TOP_Y = 0.16;

export class Monopoly3DScene {
  constructor(container, onTileClick) {
    this.container = container;
    this.onTileClick = onTileClick;
    this.isNight = false;
    this.cameraMode = 'auto';
    this.userInteracting = false;
    this.lastUserDragTime = 0;

    this.nightEmissives = [];
    this.animatedCallbacks = [];
    this.tileMeshes = [];
    this.tileOwnerBars = {};
    this.tileMortgageOverlays = {};
    this.houseGroups = {};
    this.tokenMeshes = {};
    this.particles = [];
    this.dropAnims = [];
    this.hopAnims = [];
    this.diceAnim = null;

    this.camGoalPos = new THREE.Vector3(0, 15.8, 14.8);
    this.camGoalTarget = new THREE.Vector3(0, 0.25, 0.35);

    this.initRenderer();
    this.initLightsAndEnvironment();
    this.buildBoard();
    buildAllLandmarks(
      this.scene,
      (id) => this.getTileTransform(id),
      this.nightEmissives,
      this.animatedCallbacks
    );
    this.buildDice();
    this.buildActiveHalo();
    this.initInteraction();

    this.clock = new THREE.Clock();
    this.animate();
  }

  initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xd8e8f5, 0.0085);

    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.2, 160);
    this.camera.position.set(0, 16.2, 15.2);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 4.0;
    this.controls.maxDistance = 31;
    this.controls.maxPolarAngle = Math.PI * 0.45;
    this.controls.minPolarAngle = 0.14;
    this.controls.target.set(0, 0.2, 0.3);

    this.controls.addEventListener('start', () => {
      this.userInteracting = true;
      this.lastUserDragTime = performance.now();
    });
    this.controls.addEventListener('end', () => {
      this.userInteracting = false;
      this.lastUserDragTime = performance.now();
    });

    window.addEventListener('resize', () => {
      const nw = this.container.clientWidth || window.innerWidth;
      const nh = this.container.clientHeight || window.innerHeight;
      this.camera.aspect = nw / nh;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(nw, nh);
    });
  }

  initLightsAndEnvironment() {
    // Procedural Sky Dome (Day sunset blue -> Starry Night)
    this.daySkyTex = createSkyTexture(false);
    this.nightSkyTex = createSkyTexture(true);
    this.skyMat = new THREE.MeshBasicMaterial({ map: this.daySkyTex, side: THREE.BackSide, fog: false });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(75, 24, 16), this.skyMat);
    this.scene.add(this.skyDome);

    // Moon (visible in Night mode)
    this.moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.4, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfef9c3, fog: false })
    );
    this.moonMesh.position.set(-28, 30, -34);
    this.moonMesh.visible = false;
    this.scene.add(this.moonMesh);

    // Fluffy Drifting 3D Clouds
    this.clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, transparent: true, opacity: 0.85 });
    for (let i = 0; i < 8; i++) {
      const cg = new THREE.Group();
      const s = 0.8 + (i % 3) * 0.35;
      cg.add(new THREE.Mesh(new THREE.SphereGeometry(1.1 * s, 10, 8), cloudMat));
      cg.add(new THREE.Mesh(new THREE.SphereGeometry(0.85 * s, 10, 8), cloudMat).translateX(1.0 * s).translateY(-0.15));
      cg.add(new THREE.Mesh(new THREE.SphereGeometry(0.8 * s, 10, 8), cloudMat).translateX(-0.95 * s).translateY(-0.18));
      cg.scale.set(1.25, 0.55, 0.9);
      const ang = (i / 8) * Math.PI * 2;
      const dist = 20 + (i % 3) * 7;
      cg.position.set(Math.cos(ang) * dist, 15 + (i % 3) * 3, Math.sin(ang) * dist);
      this.scene.add(cg);
      this.clouds.push({ mesh: cg, speed: 0.015 + (i % 3) * 0.006, ang, dist });
    }
    this.cloudMat = cloudMat;

    // Warm Andalusian Sun & Hemisphere Bounce Lighting
    this.hemiLight = new THREE.HemisphereLight(0xf0f8ff, 0x856d51, 0.95);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff1d6, 2.0);
    this.sunLight.position.set(14, 24, 12);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 58;
    const d = 15.5;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.00045;
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.DirectionalLight(0x93c5fd, 0.45);
    this.fillLight.position.set(-15, 11, -12);
    this.scene.add(this.fillLight);

    // Rich Night Illumination (Privé, La B3, Club Kristal, Gonzalo Nazareno, Feria, Plaza)
    this.nightLights = [];
    const addNightLight = (color, x, y, z, dist = 8.0) => {
      const l = new THREE.PointLight(color, 0, dist, 1.5);
      l.position.set(x, y, z);
      this.scene.add(l);
      this.nightLights.push(l);
    };
    addNightLight(0xf59e0b, 0, 2.5, 7.6);      // Privé gold glow
    addNightLight(0x22d3ee, -7.6, 2.5, 0);     // La B3 cyan glow
    addNightLight(0xa855f7, 0, 2.5, -7.6);     // Club Kristal violet glow
    addNightLight(0xfbbf24, 0, 3.0, 0, 11.5);  // Central courtyard warm glow
    addNightLight(0xfb923c, -7.5, 2.4, 7.5);   // IES Gonzalo Nazareno glow
    addNightLight(0xfef08a, -1.5, 2.4, -7.5);  // Feria Noria warm glow
    addNightLight(0x38bdf8, 7.5, 2.2, 5.0);    // Condequinto & Entrenúcleos glow

    // Surrounding Andalusian Olive-Grove Countryside Horizon Skirt
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x3b5932, roughness: 0.96 });
    const ground = new THREE.Mesh(new THREE.CylinderGeometry(58, 58, 0.5, 48), groundMat);
    ground.position.y = -0.62;
    ground.receiveShadow = true;
    this.scene.add(ground);
  }

  getTileTransform(tileId) {
    if (tileId === 0) return { x: RING_COORD, y: BOARD_TOP_Y, z: RING_COORD, rotY: 0, outX: 0.7, outZ: 0.7, w: CORNER_S, d: CORNER_S };
    if (tileId < 10) {
      const i = tileId - 1;
      return { x: (4 - i) * TILE_W, y: BOARD_TOP_Y, z: RING_COORD, rotY: 0, outX: 0, outZ: 1, w: TILE_W, d: TILE_D };
    }
    if (tileId === 10) return { x: -RING_COORD, y: BOARD_TOP_Y, z: RING_COORD, rotY: 0, outX: -0.7, outZ: 0.7, w: CORNER_S, d: CORNER_S };
    if (tileId < 20) {
      const i = tileId - 11;
      return { x: -RING_COORD, y: BOARD_TOP_Y, z: (4 - i) * TILE_W, rotY: -Math.PI / 2, outX: -1, outZ: 0, w: TILE_W, d: TILE_D };
    }
    if (tileId === 20) return { x: -RING_COORD, y: BOARD_TOP_Y, z: -RING_COORD, rotY: Math.PI, outX: -0.7, outZ: -0.7, w: CORNER_S, d: CORNER_S };
    if (tileId < 30) {
      const i = tileId - 21;
      return { x: (i - 4) * TILE_W, y: BOARD_TOP_Y, z: -RING_COORD, rotY: Math.PI, outX: 0, outZ: -1, w: TILE_W, d: TILE_D };
    }
    if (tileId === 30) return { x: RING_COORD, y: BOARD_TOP_Y, z: -RING_COORD, rotY: Math.PI, outX: 0.7, outZ: -0.7, w: CORNER_S, d: CORNER_S };
    const i = tileId - 31;
    return { x: RING_COORD, y: BOARD_TOP_Y, z: (i - 4) * TILE_W, rotY: Math.PI / 2, outX: 1, outZ: 0, w: TILE_W, d: TILE_D };
  }

  buildBoard() {
    const woodTex = createWoodTexture();
    const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.55, metalness: 0.08 });
    const cobbleMat = new THREE.MeshStandardMaterial({ map: createCobbleTexture(12, 12), roughness: 0.88 });
    const roadMat = new THREE.MeshStandardMaterial({ map: createAsphaltRoadTexture(), roughness: 0.88 });

    // Grand Outer Wood Frame + Cobblestone City Promenade Platform
    const tableBase = new THREE.Mesh(new THREE.BoxGeometry(BOARD_SIZE + 8.6, 0.36, BOARD_SIZE + 8.6), woodMat);
    tableBase.position.y = -0.22;
    tableBase.receiveShadow = true;
    tableBase.castShadow = true;
    this.scene.add(tableBase);

    const cityPromenade = new THREE.Mesh(new THREE.BoxGeometry(BOARD_SIZE + 5.2, 0.06, BOARD_SIZE + 5.2), cobbleMat);
    cityPromenade.position.y = -0.01;
    cityPromenade.receiveShadow = true;
    this.scene.add(cityPromenade);

    // Asphalt Ring Road Boulevard encircling the 3D city (ringR = 9.45)
    const roadR = 9.45;
    const roadLen = roadR * 2 + 1.1;
    const addRoadStrip = (w, d, x, z, rotY = 0) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), roadMat);
      m.rotation.order = 'YXZ';
      m.rotation.x = -Math.PI / 2;
      m.rotation.y = rotY;
      m.position.set(x, 0.015, z);
      m.receiveShadow = true;
      this.scene.add(m);
    };
    addRoadStrip(1.15, roadLen, roadR, 0, 0);
    addRoadStrip(1.15, roadLen, -roadR, 0, 0);
    addRoadStrip(1.15, roadLen, 0, roadR, Math.PI / 2);
    addRoadStrip(1.15, roadLen, 0, -roadR, Math.PI / 2);

    // Raised Inner Board Plinth
    const boardPlinth = new THREE.Mesh(
      new THREE.BoxGeometry(BOARD_SIZE + 0.32, 0.18, BOARD_SIZE + 0.32),
      new THREE.MeshStandardMaterial({ color: 0x1a2820, roughness: 0.45, metalness: 0.18 })
    );
    boardPlinth.position.y = 0.06;
    boardPlinth.receiveShadow = true;
    boardPlinth.castShadow = true;
    this.scene.add(boardPlinth);

    // Center Andalusian Plaza Surface
    const centerS = 9 * TILE_W;
    const centerMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(centerS, centerS),
      new THREE.MeshStandardMaterial({ map: createCenterBoardTexture(), roughness: 0.62 })
    );
    centerMesh.rotation.x = -Math.PI / 2;
    centerMesh.position.y = BOARD_TOP_Y;
    centerMesh.receiveShadow = true;
    this.scene.add(centerMesh);

    // Brass Dice Arena Ring
    const arenaRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.065, 12, 48),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.82, roughness: 0.24 })
    );
    arenaRing.rotation.x = Math.PI / 2;
    arenaRing.position.set(0, BOARD_TOP_Y + 0.035, 0.24);
    arenaRing.castShadow = true;
    this.scene.add(arenaRing);

    // 40 High-Res Tiles
    TILES.forEach((tile) => {
      const tr = this.getTileTransform(tile.id);
      const tex = createTileTexture(tile);
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.56, metalness: 0.04 });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(tr.w - 0.015, tr.d - 0.015), mat);
      mesh.rotation.order = 'YXZ';
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.y = tr.rotY;
      mesh.position.set(tr.x, BOARD_TOP_Y + 0.004, tr.z);
      mesh.receiveShadow = true;
      mesh.userData.tileId = tile.id;
      this.scene.add(mesh);
      this.tileMeshes.push(mesh);

      if (tile.type === 'property' || tile.type === 'station' || tile.type === 'utility') {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(tr.w * 0.78, 0.07, 0.14),
          new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.25 })
        );
        bar.position.set(tr.x + tr.outX * (tr.d * 0.45), BOARD_TOP_Y + 0.04, tr.z + tr.outZ * (tr.d * 0.45));
        bar.rotation.y = tr.rotY;
        bar.visible = false;
        bar.castShadow = true;
        this.scene.add(bar);
        this.tileOwnerBars[tile.id] = bar;

        const mort = new THREE.Mesh(
          new THREE.PlaneGeometry(tr.w - 0.05, tr.d - 0.05),
          new THREE.MeshBasicMaterial({ color: 0x7f1d1d, transparent: true, opacity: 0.38 })
        );
        mort.rotation.order = 'YXZ';
        mort.rotation.x = -Math.PI / 2;
        mort.rotation.y = tr.rotY;
        mort.position.set(tr.x, BOARD_TOP_Y + 0.01, tr.z);
        mort.visible = false;
        this.scene.add(mort);
        this.tileMortgageOverlays[tile.id] = mort;

        const hg = new THREE.Group();
        hg.position.set(tr.x, BOARD_TOP_Y, tr.z);
        hg.rotation.y = tr.rotY;
        this.scene.add(hg);
        this.houseGroups[tile.id] = hg;
      }
    });
  }

  buildDice() {
    const faceOrder = [3, 4, 1, 6, 2, 5];
    const mats = faceOrder.map(n => new THREE.MeshStandardMaterial({
      map: createDieFaceTexture(n), roughness: 0.22, metalness: 0.06
    }));
    const geo = new THREE.BoxGeometry(0.64, 0.64, 0.64);
    this.diceMeshes = [0, 1].map((idx) => {
      const m = new THREE.Mesh(geo, mats);
      m.rotation.order = 'YXZ';
      m.castShadow = true;
      m.receiveShadow = true;
      m.position.set(idx === 0 ? -0.6 : 0.6, BOARD_TOP_Y + 0.32, 0.24);
      this.scene.add(m);
      return m;
    });
    this.setDieImmediate(0, 5);
    this.setDieImmediate(1, 2);
  }

  getEulerForDieFace(num, yaw = 0) {
    switch (num) {
      case 1: return new THREE.Euler(0, yaw, 0, 'YXZ');
      case 6: return new THREE.Euler(Math.PI, yaw, 0, 'YXZ');
      case 2: return new THREE.Euler(-Math.PI / 2, yaw, 0, 'YXZ');
      case 5: return new THREE.Euler(Math.PI / 2, yaw, 0, 'YXZ');
      case 3: return new THREE.Euler(0, yaw, Math.PI / 2, 'YXZ');
      case 4: return new THREE.Euler(0, yaw, -Math.PI / 2, 'YXZ');
      default: return new THREE.Euler(0, yaw, 0, 'YXZ');
    }
  }

  setDieImmediate(idx, num) {
    this.diceMeshes[idx].rotation.copy(this.getEulerForDieFace(num, idx === 0 ? 0.22 : -0.3));
  }

  rollDice3D(d1, d2, onComplete) {
    if (this.cameraMode === 'auto') {
      this.setAutoCameraGoal(new THREE.Vector3(0, 9.6, 8.6), new THREE.Vector3(0, 0.3, 0.24));
    }
    const targets = [
      { pos: new THREE.Vector3(-0.62, BOARD_TOP_Y + 0.32, 0.32), num: d1, yaw: (Math.random() - 0.5) * 0.9 },
      { pos: new THREE.Vector3(0.62, BOARD_TOP_Y + 0.32, 0.16), num: d2, yaw: (Math.random() - 0.5) * 0.9 }
    ];
    const starts = [new THREE.Vector3(-2.6, 4.0, 2.2), new THREE.Vector3(2.6, 4.2, 2.0)];
    const startRots = [
      new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
      new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6)
    ];
    this.diceAnim = { elapsed: 0, duration: 0.92, starts, targets, startRots, onComplete };
  }

  buildActiveHalo() {
    this.activeHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.42, 24),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
    );
    this.activeHalo.rotation.x = -Math.PI / 2;
    this.activeHalo.position.y = BOARD_TOP_Y + 0.025;
    this.activeHalo.visible = false;
    this.scene.add(this.activeHalo);
  }

  createTokenMesh(tokenIdx, colorHex) {
    const def = TOKEN_CATALOG[tokenIdx] || TOKEN_CATALOG[0];
    const g = new THREE.Group();
    const baseMat = new THREE.MeshStandardMaterial({ color: colorHex, metalness: 0.5, roughness: 0.22 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.88, roughness: 0.18 });

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.09, 20), baseMat);
    ped.position.y = 0.045;
    ped.castShadow = true;
    g.add(ped);

    if (def.id === 'olive') {
      const olive = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 14),
        new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.18, metalness: 0.12 }));
      olive.scale.set(0.88, 1.25, 0.88);
      olive.position.y = 0.29;
      olive.castShadow = true;
      g.add(olive);
      const pimento = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 }));
      pimento.position.set(0, 0.48, 0.05);
      g.add(pimento);
    } else if (def.id === 'disco') {
      const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 1),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.06, emissive: 0x7c3aed, emissiveIntensity: 0.3 }));
      ball.position.y = 0.31;
      ball.castShadow = true;
      ball.userData.spin = true;
      g.add(ball);
    } else if (def.id === 'car') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.44), baseMat);
      body.position.y = 0.16; body.castShadow = true; g.add(body);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.22),
        new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.65, roughness: 0.12 }));
      cabin.position.set(0, 0.25, -0.02); g.add(cabin);
      const wMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
      [[-0.12, 0.14], [0.12, 0.14], [-0.12, -0.14], [0.12, -0.14]].forEach(([wx, wz]) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 10), wMat);
        w.rotation.z = Math.PI / 2; w.position.set(wx, 0.11, wz); g.add(w);
      });
    } else if (def.id === 'crown') {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.16, 8), brassMat);
      ring.position.y = 0.19; ring.castShadow = true; g.add(ring);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        g.add(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 5), brassMat).translateX(Math.cos(a) * 0.13).translateY(0.34).translateZ(Math.sin(a) * 0.13));
      }
      g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.07), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.45 })).translateY(0.29));
    } else if (def.id === 'guitar') {
      const wood = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.42 });
      const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.07, 14), wood);
      b1.rotation.x = Math.PI / 2; b1.position.y = 0.21; b1.castShadow = true; g.add(b1);
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.04), new THREE.MeshStandardMaterial({ color: 0x451a03 })).translateY(0.42));
    } else {
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.16), baseMat);
      pack.position.y = 0.24; pack.castShadow = true; g.add(pack);
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.06), brassMat).translateY(0.19).translateZ(0.1));
    }
    return g;
  }

  syncPlayers(players, activePlayerId) {
    const existingIds = new Set(players.map(p => p.id));
    Object.keys(this.tokenMeshes).forEach((k) => {
      if (!existingIds.has(Number(k))) {
        this.scene.remove(this.tokenMeshes[k]);
        delete this.tokenMeshes[k];
      }
    });

    const slotMap = {};
    players.forEach((p) => {
      if (p.bankrupt) {
        if (this.tokenMeshes[p.id]) this.tokenMeshes[p.id].visible = false;
        return;
      }
      if (!this.tokenMeshes[p.id]) {
        const mesh = this.createTokenMesh(p.tokenIdx, p.hex);
        mesh.position.copy(this.getSlotPosition(p.pos, p.inJail, 0));
        this.scene.add(mesh);
        this.tokenMeshes[p.id] = mesh;
      }
      this.tokenMeshes[p.id].visible = true;
      const key = `${p.pos}_${p.inJail ? 'J' : 'N'}`;
      if (!slotMap[key]) slotMap[key] = [];
      slotMap[key].push(p);
    });

    Object.values(slotMap).forEach((group) => {
      group.forEach((p, idx) => {
        const mesh = this.tokenMeshes[p.id];
        if (!this.isPlayerHopping(p.id)) {
          const target = this.getSlotPosition(p.pos, p.inJail, idx);
          mesh.position.lerp(target, 0.35);
          if (mesh.position.distanceTo(target) < 0.02) mesh.position.copy(target);
        }
      });
    });

    const activeP = players.find(p => p.id === activePlayerId && !p.bankrupt);
    if (activeP && this.tokenMeshes[activeP.id]) {
      this.activeHalo.visible = true;
      const mp = this.tokenMeshes[activeP.id].position;
      this.activeHalo.position.set(mp.x, BOARD_TOP_Y + 0.025, mp.z);
    } else {
      this.activeHalo.visible = false;
    }
  }

  getSlotPosition(tileId, inJail, slotIndex) {
    const tr = this.getTileTransform(tileId);
    const offsets = [[-0.22, -0.16], [0.22, -0.16], [-0.22, 0.22], [0.22, 0.22]];
    let [ox, oz] = offsets[slotIndex % 4];
    if (tileId === 10) {
      if (inJail) {
        ox = 0.22 + (slotIndex % 2) * 0.26;
        oz = -0.26 + Math.floor(slotIndex / 2) * 0.26;
      } else {
        ox = -0.46 + (slotIndex % 2) * 0.24;
        oz = 0.48;
      }
      return new THREE.Vector3(tr.x + ox, BOARD_TOP_Y, tr.z + oz);
    }
    const local = new THREE.Vector3(ox, 0, oz);
    local.applyAxisAngle(new THREE.Vector3(0, 1, 0), tr.rotY);
    return new THREE.Vector3(tr.x + local.x, BOARD_TOP_Y, tr.z + local.z);
  }

  isPlayerHopping(playerId) {
    return this.hopAnims.some(h => h.playerId === playerId);
  }

  animateTokenStep(playerId, toTileId, inJail, slotIndex, onDone) {
    const mesh = this.tokenMeshes[playerId];
    if (!mesh) { if (onDone) onDone(); return; }
    const start = mesh.position.clone();
    const end = this.getSlotPosition(toTileId, inJail, slotIndex);
    if (this.cameraMode === 'auto') this.focusCameraOnTile(toTileId);
    this.hopAnims.push({ playerId, mesh, start, end, elapsed: 0, duration: 0.21, peak: inJail ? 1.9 : 0.72, onDone });
  }

  focusCameraOnTile(tileId) {
    const tr = this.getTileTransform(tileId);
    const target = new THREE.Vector3(tr.x * 0.72, 0.4, tr.z * 0.72);
    const len = Math.hypot(tr.x, tr.z) || 1;
    const nx = tr.x / len;
    const nz = tr.z / len;
    this.setAutoCameraGoal(
      new THREE.Vector3(tr.x * 0.45 + nx * 9.6, 9.8, tr.z * 0.45 + nz * 9.6),
      target
    );
  }

  setAutoCameraGoal(pos, target) {
    this.camGoalPos.copy(pos);
    this.camGoalTarget.copy(target);
  }

  setCameraPreset(mode, activeTileId = 0) {
    this.cameraMode = mode;
    this.lastUserDragTime = 0;
    if (mode === 'overview') {
      this.setAutoCameraGoal(new THREE.Vector3(0, 18.2, 13.0), new THREE.Vector3(0, 0.15, 0.2));
    } else if (mode === 'street') {
      const tr = this.getTileTransform(activeTileId);
      const len = Math.hypot(tr.x, tr.z) || 1;
      this.setAutoCameraGoal(
        new THREE.Vector3(tr.x + (tr.x / len) * 5.8, 4.2, tr.z + (tr.z / len) * 5.8),
        new THREE.Vector3(tr.x * 0.88, 0.75, tr.z * 0.88)
      );
    } else {
      this.focusCameraOnTile(activeTileId);
    }
  }

  setTimeOfDay(night) {
    this.isNight = night;
    this.skyMat.map = night ? this.nightSkyTex : this.daySkyTex;
    this.skyMat.needsUpdate = true;
    this.moonMesh.visible = night;
    this.cloudMat.opacity = night ? 0.18 : 0.85;

    if (night) {
      this.scene.fog = new THREE.FogExp2(0x0b1024, 0.013);
      this.hemiLight.color.setHex(0x3b4d8c);
      this.hemiLight.groundColor.setHex(0x111827);
      this.hemiLight.intensity = 0.58;
      this.sunLight.color.setHex(0x93c5fd);
      this.sunLight.intensity = 0.58;
      this.nightLights.forEach(l => l.intensity = 2.8);
      this.nightEmissives.forEach(e => e.mat.emissiveIntensity = e.night);
    } else {
      this.scene.fog = new THREE.FogExp2(0xd8e8f5, 0.0085);
      this.hemiLight.color.setHex(0xf0f8ff);
      this.hemiLight.groundColor.setHex(0x856d51);
      this.hemiLight.intensity = 0.95;
      this.sunLight.color.setHex(0xfff1d6);
      this.sunLight.intensity = 2.0;
      this.nightLights.forEach(l => l.intensity = 0);
      this.nightEmissives.forEach(e => e.mat.emissiveIntensity = e.day);
    }
  }

  syncProperties(propsState, players) {
    TILES.forEach((tile) => {
      const info = propsState[tile.id];
      if (!info) return;

      const bar = this.tileOwnerBars[tile.id];
      if (bar) {
        if (info.owner !== null) {
          bar.visible = true;
          bar.material.color.setHex(players[info.owner].hex);
        } else {
          bar.visible = false;
        }
      }

      const mort = this.tileMortgageOverlays[tile.id];
      if (mort) mort.visible = !!info.mortgaged;

      const hg = this.houseGroups[tile.id];
      if (hg && tile.type === 'property') {
        const currentCount = hg.userData.count || 0;
        if (currentCount !== info.houses) {
          hg.clear();
          hg.userData.count = info.houses;
          const tr = this.getTileTransform(tile.id);
          const bandZ = -tr.d * 0.37;

          if (info.houses === 5) {
            const hotel = this.createHotelMesh();
            hotel.position.set(0, 0, bandZ);
            hg.add(hotel);
            this.triggerDropAnim(hotel, 0);
            this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.5, tr.z), 0xdc2626, 18);
          } else {
            for (let h = 0; h < info.houses; h++) {
              const house = this.createHouseMesh();
              house.position.set(-0.34 + h * 0.225, 0, bandZ);
              hg.add(house);
              if (h >= currentCount) {
                this.triggerDropAnim(house, 0);
                this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.35, tr.z), 0x22c55e, 10);
              }
            }
          }
        }
      }
    });
  }

  // Detailed Andalusian 3D House (stucco walls, emerald gable roof, chimney, door & glowing window)
  createHouseMesh() {
    const g = new THREE.Group();
    const walls = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.17, 0.18),
      new THREE.MeshStandardMaterial({ color: 0xfef9ef, roughness: 0.72 })
    );
    walls.position.y = 0.085; walls.castShadow = true; g.add(walls);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.12, 4),
      new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.55 })
    );
    roof.rotation.y = Math.PI / 4; roof.position.y = 0.23; roof.castShadow = true; g.add(roof);

    // Chimney + front door + warm glowing window
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.04), new THREE.MeshStandardMaterial({ color: 0xb94a2c })).translateX(0.05).translateY(0.26).translateZ(-0.03));
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.02), new THREE.MeshStandardMaterial({ color: 0x78350f })).translateX(-0.035).translateY(0.045).translateZ(0.09));
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.9 })).translateX(0.045).translateY(0.1).translateZ(0.09));
    return g;
  }

  // Detailed 3D Andalusian Grand Hotel (3 floors, lit windows, entrance canopy & golden crown)
  createHotelMesh() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.44, 0.26),
      new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.42 })
    );
    body.position.y = 0.22; body.castShadow = true; g.add(body);
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.82, roughness: 0.22 });
    const winMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.0 });

    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.3), goldMat).translateY(0.46));
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.1), goldMat).translateY(0.12).translateZ(0.15));
    // Rows of glowing hotel windows
    for (let r = 0; r < 2; r++) {
      for (let c = -1; c <= 1; c++) {
        g.add(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.02), winMat).translateX(c * 0.13).translateY(0.24 + r * 0.12).translateZ(0.135));
      }
    }
    return g;
  }

  triggerDropAnim(obj, endY) {
    obj.position.y = endY + 1.8;
    this.dropAnims.push({ obj, startY: endY + 1.8, endY, elapsed: 0, duration: 0.42 });
  }

  spawnBurst(worldPos, colorHex = 0xfacc15, count = 20) {
    const geo = new THREE.BoxGeometry(0.09, 0.09, 0.09);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: colorHex });
      const m = new THREE.Mesh(geo, mat);
      m.position.copy(worldPos);
      this.scene.add(m);
      const a = Math.random() * Math.PI * 2;
      const spd = 1.4 + Math.random() * 2.8;
      this.particles.push({
        mesh: m,
        vel: new THREE.Vector3(Math.cos(a) * spd, 2.5 + Math.random() * 3.5, Math.sin(a) * spd),
        life: 0,
        maxLife: 0.9 + Math.random() * 0.5
      });
    }
  }

  celebrateVictory() {
    const colors = [0xfacc15, 0xef4444, 0x22c55e, 0x38bdf8, 0xc084fc];
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        this.spawnBurst(new THREE.Vector3((Math.random() - 0.5) * 6, 1.8, (Math.random() - 0.5) * 6), colors[i % colors.length], 26);
      }, i * 240);
    }
  }

  initInteraction() {
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0, downY = 0;

    this.renderer.domElement.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; });
    this.renderer.domElement.addEventListener('pointerup', (e) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 7) return;
      const rect = this.renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, this.camera);
      const hits = raycaster.intersectObjects(this.tileMeshes, false);
      if (hits.length > 0 && this.onTileClick) this.onTileClick(hits[0].object.userData.tileId);
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    for (const cb of this.animatedCallbacks) cb(t, this.isNight);

    // Drift 3D Clouds
    this.clouds.forEach((c) => {
      const a = c.ang + t * c.speed;
      c.mesh.position.x = Math.cos(a) * c.dist;
      c.mesh.position.z = Math.sin(a) * c.dist;
    });

    Object.values(this.tokenMeshes).forEach(g => {
      g.children.forEach(c => { if (c.userData.spin) c.rotation.y = t * 2.2; });
    });
    if (this.activeHalo.visible) {
      const s = 1 + Math.sin(t * 5) * 0.1;
      this.activeHalo.scale.set(s, s, 1);
    }

    if (this.diceAnim) {
      const a = this.diceAnim;
      a.elapsed += dt;
      const u = Math.min(1, a.elapsed / a.duration);
      const easeOut = 1 - Math.pow(1 - u, 3);
      const bounce = u < 0.55
        ? Math.sin((u / 0.55) * Math.PI) * 2.8
        : u < 0.82
        ? Math.sin(((u - 0.55) / 0.27) * Math.PI) * 0.9
        : Math.sin(((u - 0.82) / 0.18) * Math.PI) * 0.25;

      [0, 1].forEach((i) => {
        const m = this.diceMeshes[i];
        m.position.lerpVectors(a.starts[i], a.targets[i].pos, easeOut);
        m.position.y = a.targets[i].pos.y + bounce;
        const targetEuler = this.getEulerForDieFace(a.targets[i].num, a.targets[i].yaw);
        if (u < 0.78) {
          const spin = (1 - u) * 14;
          m.rotation.set(a.startRots[i].x + spin, a.startRots[i].y + spin * 1.3, a.startRots[i].z + spin * 0.8, 'YXZ');
        } else {
          const settle = (u - 0.78) / 0.22;
          m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, targetEuler.x, settle);
          m.rotation.y = THREE.MathUtils.lerp(m.rotation.y, targetEuler.y, settle);
          m.rotation.z = THREE.MathUtils.lerp(m.rotation.z, targetEuler.z, settle);
        }
      });

      if (u >= 1) {
        [0, 1].forEach(i => {
          this.diceMeshes[i].position.copy(a.targets[i].pos);
          this.diceMeshes[i].rotation.copy(this.getEulerForDieFace(a.targets[i].num, a.targets[i].yaw));
        });
        const cb = a.onComplete;
        this.diceAnim = null;
        if (cb) cb();
      }
    }

    for (let i = this.hopAnims.length - 1; i >= 0; i--) {
      const h = this.hopAnims[i];
      h.elapsed += dt;
      const u = Math.min(1, h.elapsed / h.duration);
      h.mesh.position.lerpVectors(h.start, h.end, u);
      h.mesh.position.y = BOARD_TOP_Y + Math.sin(u * Math.PI) * h.peak;
      const stretch = 1 + Math.sin(u * Math.PI) * 0.16;
      h.mesh.scale.set(1 / Math.sqrt(stretch), stretch, 1 / Math.sqrt(stretch));
      if (u >= 1) {
        h.mesh.position.copy(h.end);
        h.mesh.scale.set(1, 1, 1);
        this.hopAnims.splice(i, 1);
        if (h.onDone) h.onDone();
      }
    }

    for (let i = this.dropAnims.length - 1; i >= 0; i--) {
      const d = this.dropAnims[i];
      d.elapsed += dt;
      const u = Math.min(1, d.elapsed / d.duration);
      const bounceOut = 1 - Math.abs(Math.cos(u * Math.PI * 1.5)) * (1 - u);
      d.obj.position.y = THREE.MathUtils.lerp(d.startY, d.endY, bounceOut);
      if (u >= 1) { d.obj.position.y = d.endY; this.dropAnims.splice(i, 1); }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      p.vel.y -= 9.5 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += 5 * dt;
      p.mesh.rotation.y += 4 * dt;
      if (p.mesh.position.y < BOARD_TOP_Y) { p.mesh.position.y = BOARD_TOP_Y; p.vel.y *= -0.35; }
      if (p.life >= p.maxLife) { this.scene.remove(p.mesh); p.mesh.material.dispose(); this.particles.splice(i, 1); }
    }

    const sinceDrag = performance.now() - this.lastUserDragTime;
    if (!this.userInteracting && (sinceDrag > 4500 || this.lastUserDragTime === 0)) {
      this.camera.position.lerp(this.camGoalPos, 0.045);
      this.controls.target.lerp(this.camGoalTarget, 0.06);
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
