import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TILES, TOKEN_CATALOG } from './data.js';
import {
  createTileTexture,
  createCityGroundTexture,
  createWoodTexture,
  createDieFaceTexture,
  createSkyTexture
} from './textures.js';
import { buildCentralCity } from './city3d.js';
import { createMonopolyTokenMesh } from './tokens3d.js';

const TILE_W = 1.1;
const CORNER_S = 1.65;
const TILE_D = 1.65;
const BOARD_SIZE = 2 * CORNER_S + 9 * TILE_W; // 13.2
const HALF = BOARD_SIZE / 2; // 6.6
const RING_COORD = HALF - CORNER_S / 2; // 5.775
const BOARD_TOP_Y = 0.22;

export class Monopoly3DScene {
  constructor(container, onTileClick, initialQuality = null) {
    this.container = container;
    this.onTileClick = onTileClick;
    this.isNight = false;
    this.cameraMode = 'auto';
    this.userInteracting = false;
    this.lastUserDragTime = 0;
    this.isTabHidden = document.hidden;
    this.lastRenderTime = 0;
    this.lastBgAz = null;
    this.lastBgPol = null;

    // Auto-detect mobile / low-core devices -> Eco; desktop -> Normal (user can switch in Menu!)
    const isMobileOrLow = (window.innerWidth < 820) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    this.quality = initialQuality || (isMobileOrLow ? 'eco' : 'normal');

    this.nightEmissives = [];
    this.animatedCallbacks = [];
    this.tileMeshes = [];
    this.tileById = {};
    this.tileOwnerBars = {};
    this.tileMortgageOverlays = {};
    this.houseGroups = {};
    this.tokenMeshes = {};
    this.particles = [];
    this.dropAnims = [];
    this.hopAnims = [];
    this.shockwaves = [];
    this.flyingBills = [];
    this.flyingCoins = [];
    this.tileBounces = [];
    this.tileFlips = [];
    this.bankruptAnims = [];
    this.diceAnim = null;
    this.cardAnim = null;
    this.clubPartyAnim = null;
    this.jailAnim = null;
    this.jailSirenTimer = 0;
    this.activePlayerId = null;
    this.fxTimeouts = new Set();

    // Reusable shared geometries for 3D particle/money/card FX (zero per-event GPU buffer allocation!)
    this.sharedFxGeos = {
      particle: new THREE.BoxGeometry(0.09, 0.09, 0.09),
      bill: new THREE.BoxGeometry(0.32, 0.014, 0.16),
      coin: new THREE.CylinderGeometry(0.11, 0.11, 0.032, 10),
      ring: new THREE.RingGeometry(0.22, 0.34, 22),
      card: new RoundedBoxGeometry(0.95, 0.04, 0.62, 1, 0.01)
    };
    Object.values(this.sharedFxGeos).forEach((g) => { g.userData.shared = true; });

    // Reusable shared FX materials (avoids per-turn GPU shader/material churn)
    this.sharedFxMats = {
      coin: new THREE.MeshStandardMaterial({
        color: 0xfacc15, metalness: 0.88, roughness: 0.18, emissive: 0xca8a04, emissiveIntensity: 0.25
      })
    };
    this.sharedFxMats.coin.userData.shared = true;
    this.fxParticleMats = new Map();
    this.fxBillMats = new Map();

    this.camGoalPos = new THREE.Vector3(0, 16.2, 14.8);
    this.camGoalTarget = new THREE.Vector3(0, 0.25, 1.55);

    this.initRenderer();
    this.initLightsAndEnvironment();
    this.buildBoard();
    buildCentralCity(
      this.scene,
      BOARD_TOP_Y,
      this.nightEmissives,
      this.animatedCallbacks
    );
    this.buildDice();
    this.buildActiveHalo();
    this.buildJailEffects();
    this.buildClubSpotlights();
    this.initInteraction();
    this.setQuality(this.quality);

    // Zero CPU/GPU usage when the user switches browser tabs or locks their phone!
    document.addEventListener('visibilitychange', () => {
      this.isTabHidden = document.hidden;
      if (!this.isTabHidden) {
        this.clock.getDelta();
        this.lastRenderTime = 0;
      }
    });

    this.clock = new THREE.Clock();
    this.animate(0);
  }

  initRenderer() {
    this.scene = new THREE.Scene();

    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(40, w / h, 0.2, 140);
    this.camera.position.set(0, 15.2, 13.4);

    // powerPreference:'default' + stencil:false keeps laptop fans quiet & cuts memory bandwidth
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, stencil: false, powerPreference: 'default' });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.container.appendChild(this.renderer.domElement);

    // Real IBL Reflections (gold, brass, chrome, crystal, water, glass!)
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
    this.scene.environmentIntensity = 0.58;
    roomEnv.dispose();
    pmrem.dispose();

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 3.6;
    this.controls.maxDistance = 28;
    this.controls.maxPolarAngle = Math.PI * 0.45;
    this.controls.minPolarAngle = 0.14;
    this.controls.target.set(0, 0.3, 0.1);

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

  setQuality(mode) {
    this.quality = (mode === 'eco' || mode === 'high') ? mode : 'normal';
    const dpr = window.devicePixelRatio || 1;
    if (this.quality === 'eco') {
      this.renderer.setPixelRatio(Math.min(dpr, 1.0));
      this.renderer.shadowMap.enabled = false;
      if (this.sunLight) this.sunLight.castShadow = false;
    } else if (this.quality === 'high') {
      this.renderer.setPixelRatio(Math.min(dpr, 1.75));
      this.renderer.shadowMap.enabled = true;
      if (this.sunLight) {
        this.sunLight.castShadow = true;
        if (this.sunLight.shadow.mapSize.x !== 1024) {
          this.sunLight.shadow.mapSize.set(1024, 1024);
          if (this.sunLight.shadow.map) { this.sunLight.shadow.map.dispose(); this.sunLight.shadow.map = null; }
        }
      }
    } else {
      // Balanced default: sharp 1.35x cap + lightweight 512px PCF shadow map + adaptive 30/60 FPS!
      this.renderer.setPixelRatio(Math.min(dpr, 1.35));
      this.renderer.shadowMap.enabled = true;
      if (this.sunLight) {
        this.sunLight.castShadow = true;
        if (this.sunLight.shadow.mapSize.x !== 512) {
          this.sunLight.shadow.mapSize.set(512, 512);
          if (this.sunLight.shadow.map) { this.sunLight.shadow.map.dispose(); this.sunLight.shadow.map = null; }
        }
      }
    }
    if (this.ambientSparkles) {
      this.ambientSparkles.visible = this.quality !== 'eco' || this.theme === 'galaxy' || this.theme === 'night';
    }
    this.renderer.shadowMap.needsUpdate = true;
  }

  createSparkleTexture() {
    const S = 64;
    const c = document.createElement('canvas');
    c.width = S; c.height = S;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(S / 2, S / 2, 1, S / 2, S / 2, S * 0.46);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,0.85)');
    g.addColorStop(0.55, 'rgba(200,230,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(S / 2, 6); ctx.lineTo(S / 2, S - 6);
    ctx.moveTo(6, S / 2); ctx.lineTo(S - 6, S / 2);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  initLightsAndEnvironment() {
    this.theme = 'day';
    this.bgLayerEls = {
      day: document.getElementById('bg-img-day'),
      sunset: document.getElementById('bg-img-sunset'),
      night: document.getElementById('bg-img-night'),
      galaxy: document.getElementById('bg-img-galaxy')
    };

    // Crisp Circular Star-Flare Particles (lean 130 points instead of 260!)
    const sparkleTex = this.createSparkleTexture();
    const count = 130;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xbae6fd),
      new THREE.Color(0xfef08a),
      new THREE.Color(0xe879f9),
      new THREE.Color(0x93c5fd)
    ];
    for (let i = 0; i < count; i++) {
      const r = 13.5 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.35) * 20;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r;
      const c = palette[i % palette.length];
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.ambientSparklesMat = new THREE.PointsMaterial({
      size: 0.55,
      map: sparkleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false
    });
    this.ambientSparkles = new THREE.Points(pGeo, this.ambientSparklesMat);
    this.scene.add(this.ambientSparkles);

    // Animated Shooting Stars (Estrellas Fugaces) for Night & Galaxy modes!
    this.shootingStars = [];
    const streakGeo = new THREE.CylinderGeometry(0.004, 0.045, 2.8, 5);
    streakGeo.rotateZ(Math.PI / 2);
    for (let i = 0; i < 2; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i === 1 ? 0xbae6fd : 0xfffbeb,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false
      });
      const mesh = new THREE.Mesh(streakGeo, mat);
      this.scene.add(mesh);
      this.shootingStars.push({
        mesh,
        mat,
        timer: 1.5 + i * 3.8,
        duration: 1.1,
        start: new THREE.Vector3(),
        dir: new THREE.Vector3()
      });
    }

    // Subtle cosmic aura under board in Galaxy mode only
    this.cosmicAura = new THREE.Mesh(
      new THREE.RingGeometry(8.8, 12.2, 48),
      new THREE.MeshBasicMaterial({ color: 0x818cf8, side: THREE.DoubleSide, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
    );
    this.cosmicAura.rotation.x = -Math.PI / 2;
    this.cosmicAura.position.y = -0.38;
    this.cosmicAura.visible = false;
    this.scene.add(this.cosmicAura);

    this.hemiLight = new THREE.HemisphereLight(0xf5faff, 0x8b7153, 0.85);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff1d6, 2.05);
    this.sunLight.position.set(12, 22, 11);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(512, 512);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 48;
    const d = 8.5;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.DirectionalLight(0x93c5fd, 0.42);
    this.fillLight.position.set(-14, 10, -10);
    this.scene.add(this.fillLight);

    // 2 Lightweight Interior City Night Accent Lights (down from 7 PointLights = ~65% cheaper PBR shaders!)
    this.nightLights = [];
    const addNL = (color, x, y, z, dist = 12.0) => {
      const l = new THREE.PointLight(color, 0, dist, 1.4);
      l.position.set(x, y, z);
      this.scene.add(l);
      this.nightLights.push(l);
    };
    addNL(0xfbbf24, 0.5, 2.8, 1.2, 13.0);  // Warm central plaza + Privé + Ayuntamiento glow
    addNL(0xa855f7, -2.0, 2.6, -2.2, 12.5); // Club Kristal + La B3 neon violet/cyan wash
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
    const woodMat = new THREE.MeshStandardMaterial({ map: createWoodTexture(), roughness: 0.42, metalness: 0.12 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.22 });

    // Luxurious Smoothly Beveled Mahogany Monopoly Board Frame (Zero Outer Clutter!)
    const outerFrame = new THREE.Mesh(
      new RoundedBoxGeometry(BOARD_SIZE + 1.15, 0.54, BOARD_SIZE + 1.15, 4, 0.14),
      woodMat
    );
    outerFrame.position.y = -0.07;
    outerFrame.castShadow = true;
    outerFrame.receiveShadow = true;
    this.scene.add(outerFrame);

    // Brushed Brass Inlay Molding around Board Perimeter
    const brassRim = new THREE.Mesh(
      new RoundedBoxGeometry(BOARD_SIZE + 0.34, 0.24, BOARD_SIZE + 0.34, 3, 0.05),
      brassMat
    );
    brassRim.position.y = 0.09;
    brassRim.receiveShadow = true;
    this.scene.add(brassRim);

    // Dark Slate Tile Bed
    const slateBed = new THREE.Mesh(
      new THREE.BoxGeometry(BOARD_SIZE + 0.08, 0.16, BOARD_SIZE + 0.08),
      new THREE.MeshStandardMaterial({ color: 0x16221b, roughness: 0.5 })
    );
    slateBed.position.y = 0.138;
    slateBed.receiveShadow = true;
    this.scene.add(slateBed);

    // Center Living City Diorama Ground Plane (2048x2048 custom Dos Hermanas plaza/avenues/parks!)
    const centerS = 9 * TILE_W;
    const centerMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(centerS, centerS),
      new THREE.MeshStandardMaterial({ map: createCityGroundTexture(), roughness: 0.72, metalness: 0.04 })
    );
    centerMesh.rotation.x = -Math.PI / 2;
    centerMesh.position.y = BOARD_TOP_Y;
    centerMesh.receiveShadow = true;
    this.scene.add(centerMesh);

    // Sculpted Brass Ring Framing the Central Velvet Dice Arena
    const arenaRing = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.055, 14, 56), brassMat);
    arenaRing.rotation.x = Math.PI / 2;
    arenaRing.position.set(0, BOARD_TOP_Y + 0.03, 0);
    arenaRing.castShadow = true;
    this.scene.add(arenaRing);

    // 40 Premium High-Res Beveled Tiles
    TILES.forEach((tile) => {
      const tr = this.getTileTransform(tile.id);
      const tex = createTileTexture(tile);
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.48, metalness: 0.06 });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(tr.w - 0.015, tr.d - 0.015), mat);
      mesh.rotation.order = 'YXZ';
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.y = tr.rotY;
      mesh.position.set(tr.x, BOARD_TOP_Y + 0.004, tr.z);
      mesh.receiveShadow = true;
      mesh.userData.tileId = tile.id;
      this.scene.add(mesh);
      this.tileMeshes.push(mesh);
      this.tileById[tile.id] = mesh;

      if (tile.type === 'property' || tile.type === 'station' || tile.type === 'utility') {
        const bar = new THREE.Mesh(
          new RoundedBoxGeometry(tr.w * 0.76, 0.075, 0.14, 2, 0.025),
          new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.35 })
        );
        bar.position.set(tr.x + tr.outX * (tr.d * 0.46), BOARD_TOP_Y + 0.04, tr.z + tr.outZ * (tr.d * 0.46));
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
    // 6 face materials mapped cleanly to a BoxGeometry (crisp ivory dice with subtle brass-edge polish!)
    const faceOrder = [3, 4, 1, 6, 2, 5];
    const mats = faceOrder.map(n => new THREE.MeshStandardMaterial({
      map: createDieFaceTexture(n), roughness: 0.18, metalness: 0.08
    }));
    const geo = new THREE.BoxGeometry(0.58, 0.58, 0.58);
    this.diceMeshes = [0, 1].map((idx) => {
      const m = new THREE.Mesh(geo, mats);
      m.rotation.order = 'YXZ';
      m.castShadow = true;
      m.receiveShadow = true;
      m.position.set(idx === 0 ? -0.52 : 0.52, BOARD_TOP_Y + 0.29, 0);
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

  rollDice3D(d1, d2, onComplete, fromSideIdx = 0, speedMult = 1) {
    if (this.cameraMode === 'auto') {
      this.setAutoCameraGoal(new THREE.Vector3(0, 8.6, 7.6), new THREE.Vector3(0, 0.3, 0));
    }
    const targets = [
      { pos: new THREE.Vector3(-0.52, BOARD_TOP_Y + 0.29, 0.12), num: d1, yaw: (Math.random() - 0.5) * 0.9 },
      { pos: new THREE.Vector3(0.52, BOARD_TOP_Y + 0.29, -0.1), num: d2, yaw: (Math.random() - 0.5) * 0.9 }
    ];
    // Launch dice from the active player's board side (0=bottom, 1=left, 2=top, 3=right)
    const side = ((fromSideIdx % 4) + 4) % 4;
    let starts;
    if (side === 1) {
      starts = [new THREE.Vector3(-3.8, 3.6, -1.1), new THREE.Vector3(-3.6, 3.8, 1.1)];
    } else if (side === 2) {
      starts = [new THREE.Vector3(-1.4, 3.6, -3.7), new THREE.Vector3(1.4, 3.8, -3.5)];
    } else if (side === 3) {
      starts = [new THREE.Vector3(3.8, 3.6, -1.1), new THREE.Vector3(3.6, 3.8, 1.1)];
    } else {
      starts = [new THREE.Vector3(-1.8, 3.6, 3.2), new THREE.Vector3(1.8, 3.8, 3.1)];
    }
    const startRots = [
      new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
      new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6)
    ];
    const mult = Math.max(0.5, speedMult || 1);
    this.diceAnim = { elapsed: 0, duration: 1.55 / mult, starts, targets, startRots, onComplete };
  }

  buildActiveHalo() {
    this.activeHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.42, 24),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    this.activeHalo.rotation.x = -Math.PI / 2;
    this.activeHalo.position.y = BOARD_TOP_Y + 0.025;
    this.activeHalo.visible = false;
    this.scene.add(this.activeHalo);
  }

  buildJailEffects() {
    const tr = this.getTileTransform(10);
    this.jailBasePos = new THREE.Vector3(tr.x + 0.35, BOARD_TOP_Y, tr.z - 0.13);

    const cage = new THREE.Group();
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.86, roughness: 0.28 });
    const warnMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.45, roughness: 0.35 });
    const W = 0.92;
    const H = 0.92;
    const barGeo = new THREE.CylinderGeometry(0.018, 0.018, H, 8);
    const frameH = new THREE.BoxGeometry(W + 0.06, 0.055, 0.055);
    const frameV = new THREE.BoxGeometry(0.055, 0.055, W + 0.06);

    // Top & bottom iron perimeter frames
    [0.03, H].forEach((y) => {
      [-W / 2, W / 2].forEach((z) => {
        const m = new THREE.Mesh(frameH, ironMat);
        m.position.set(0, y, z); m.castShadow = true; cage.add(m);
      });
      [-W / 2, W / 2].forEach((x) => {
        const m = new THREE.Mesh(frameV, ironMat);
        m.position.set(x, y, 0); m.castShadow = true; cage.add(m);
      });
    });

    // Vertical detention bars around all 4 sides
    const offsets = [-W / 2, -W / 4, 0, W / 4, W / 2];
    offsets.forEach((o) => {
      [-W / 2, W / 2].forEach((edge) => {
        const b1 = new THREE.Mesh(barGeo, ironMat);
        b1.position.set(o, H / 2, edge); b1.castShadow = true; cage.add(b1);
        if (Math.abs(o) < W / 2 - 0.01) {
          const b2 = new THREE.Mesh(barGeo, ironMat);
          b2.position.set(edge, H / 2, o); b2.castShadow = true; cage.add(b2);
        }
      });
    });

    // Glowing orange detention top trim
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.07, 0.14), warnMat);
    cap.position.set(0, H + 0.06, W / 2);
    cage.add(cap);

    // Flashing red & blue detention siren domes (zero extra PointLights in PBR shaders!)
    this.jailSirenGroup = new THREE.Group();
    this.jailSirenGroup.position.set(0, H + 0.16, 0);
    this.jailDomeMatR = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xff2222, emissiveIntensity: 3.0 });
    this.jailDomeMatB = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 3.0 });
    const domeL = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), this.jailDomeMatR);
    domeL.position.x = -0.18;
    const domeR = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), this.jailDomeMatB);
    domeR.position.x = 0.18;
    this.jailSirenGroup.add(domeL, domeR);
    this.jailSirenGroup.visible = false;
    cage.add(this.jailSirenGroup);

    cage.position.copy(this.jailBasePos);
    cage.visible = false;
    this.scene.add(cage);
    this.jailCage = cage;
  }

  buildClubSpotlights() {
    const g = new THREE.Group();
    const coneGeo = new THREE.ConeGeometry(1.15, 4.4, 20, 1, true);
    coneGeo.translate(0, -2.2, 0);
    this.clubBeamMat1 = new THREE.MeshBasicMaterial({
      color: 0xfacc15, transparent: true, opacity: 0, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    this.clubBeamMat2 = new THREE.MeshBasicMaterial({
      color: 0xec4899, transparent: true, opacity: 0, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    this.clubBeam1 = new THREE.Mesh(coneGeo, this.clubBeamMat1);
    this.clubBeam1.position.set(-0.55, 4.4, 0);
    this.clubBeam2 = new THREE.Mesh(coneGeo, this.clubBeamMat2);
    this.clubBeam2.position.set(0.55, 4.4, 0);
    g.add(this.clubBeam1, this.clubBeam2);
    g.visible = false;
    this.scene.add(g);
    this.clubSpotlightGroup = g;
  }

  scheduleFxTimeout(fn, delayMs) {
    const id = setTimeout(() => {
      this.fxTimeouts.delete(id);
      fn();
    }, delayMs);
    this.fxTimeouts.add(id);
    return id;
  }

  disposeObject3D(obj) {
    if (!obj) return;
    const geos = new Set();
    const mats = new Set();
    obj.traverse((child) => {
      if (child.geometry && !child.geometry.userData?.shared) {
        geos.add(child.geometry);
      }
      if (child.material) {
        const list = Array.isArray(child.material) ? child.material : [child.material];
        for (const m of list) {
          if (m && !m.userData?.shared) mats.add(m);
        }
      }
    });
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
  }

  getFxParticleMat(colorHex) {
    let mat = this.fxParticleMats.get(colorHex);
    if (!mat) {
      mat = new THREE.MeshBasicMaterial({ color: colorHex });
      if (this.fxParticleMats.size < 48) {
        mat.userData.shared = true;
        this.fxParticleMats.set(colorHex, mat);
      }
    }
    return mat;
  }

  getFxBillMat(colorHex, isGold) {
    const key = `${colorHex}_${isGold ? 1 : 0}`;
    let mat = this.fxBillMats.get(key);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({
        color: isGold ? 0xfacc15 : colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.25,
        roughness: 0.35
      });
      if (this.fxBillMats.size < 48) {
        mat.userData.shared = true;
        this.fxBillMats.set(key, mat);
      }
    }
    return mat;
  }

  clearHouseGroup(hg) {
    if (!hg) return;
    if (this.dropAnims.length > 0) {
      this.dropAnims = this.dropAnims.filter((d) => d.obj && d.obj.parent !== hg);
    }
    for (const child of hg.children) {
      this.disposeObject3D(child);
    }
    hg.clear();
    hg.userData.count = 0;
  }

  resetMatch() {
    // Cancel all scheduled FX timeouts (club party, monopoly celebration, victory bursts)
    if (this.fxTimeouts) {
      this.fxTimeouts.forEach((id) => clearTimeout(id));
      this.fxTimeouts.clear();
    }

    // Clear dice animation and settle dice meshes cleanly onto the arena floor
    this.diceAnim = null;
    if (this.diceMeshes && this.diceMeshes.length >= 2) {
      this.diceMeshes[0].position.set(-0.52, BOARD_TOP_Y + 0.29, 0);
      this.diceMeshes[1].position.set(0.52, BOARD_TOP_Y + 0.29, 0);
      this.setDieImmediate(0, 5);
      this.setDieImmediate(1, 2);
    }

    // Clear token movement, bankruptcy & house/hotel drop animation queues
    this.hopAnims = [];
    this.bankruptAnims = [];
    this.dropAnims = [];

    // Clear card draw 3D animation and dispose its mesh/material
    if (this.cardAnim && this.cardAnim.mesh) {
      this.scene.remove(this.cardAnim.mesh);
      this.disposeObject3D(this.cardAnim.mesh);
    }
    this.cardAnim = null;

    // Clear club VIP spotlight animation and hide beams
    this.clubPartyAnim = null;
    if (this.clubSpotlightGroup) this.clubSpotlightGroup.visible = false;
    if (this.clubBeamMat1) this.clubBeamMat1.opacity = 0;
    if (this.clubBeamMat2) this.clubBeamMat2.opacity = 0;

    // Reset jail animation, siren group & iron cage transform/visibility
    this.jailAnim = null;
    this.jailSirenTimer = 0;
    if (this.jailSirenGroup) {
      this.jailSirenGroup.visible = false;
      this.jailSirenGroup.rotation.set(0, 0, 0);
    }
    if (this.jailCage) {
      this.jailCage.visible = false;
      if (this.jailBasePos) this.jailCage.position.copy(this.jailBasePos);
      this.jailCage.rotation.set(0, 0, 0);
    }

    // Restore any in-flight tile bounce / mortgage-flip animations
    for (const tb of this.tileBounces) {
      if (tb.mesh) tb.mesh.position.y = tb.baseY;
    }
    this.tileBounces = [];
    for (const tf of this.tileFlips) {
      if (tf.mesh) {
        tf.mesh.position.y = tf.baseY;
        tf.mesh.rotation.x = tf.baseRotX;
      }
    }
    this.tileFlips = [];

    // Remove and dispose transient FX meshes (preserving shared geometries/materials)
    for (const sw of this.shockwaves) {
      this.scene.remove(sw.mesh);
      if (sw.mesh.material && !sw.mesh.material.userData?.shared) sw.mesh.material.dispose();
    }
    this.shockwaves = [];

    for (const p of this.particles) {
      this.scene.remove(p.mesh);
      if (p.mesh.material && !p.mesh.material.userData?.shared) p.mesh.material.dispose();
    }
    this.particles = [];

    for (const b of this.flyingBills) {
      this.scene.remove(b.mesh);
      if (b.mesh.material && !b.mesh.material.userData?.shared) b.mesh.material.dispose();
    }
    this.flyingBills = [];

    for (const c of this.flyingCoins) {
      this.scene.remove(c.mesh);
      if (c.mesh.material && !c.mesh.material.userData?.shared) c.mesh.material.dispose();
    }
    this.flyingCoins = [];

    // Hide active halo and reset active player
    this.activePlayerId = null;
    if (this.activeHalo) {
      this.activeHalo.visible = false;
      this.activeHalo.scale.set(1, 1, 1);
    }

    // Remove and dispose every token mesh (non-shared geometries/materials only)
    Object.values(this.tokenMeshes).forEach((mesh) => {
      this.scene.remove(mesh);
      this.disposeObject3D(mesh);
    });
    this.tokenMeshes = {};

    // Remove and dispose every house/hotel mesh and reset owner/mortgage indicators
    Object.values(this.houseGroups).forEach((hg) => this.clearHouseGroup(hg));
    Object.values(this.tileOwnerBars).forEach((bar) => { bar.visible = false; });
    Object.values(this.tileMortgageOverlays).forEach((mort) => { mort.visible = false; });
  }

  triggerJailSlam() {
    this.jailCage.visible = true;
    this.jailCage.position.set(this.jailBasePos.x, BOARD_TOP_Y + 4.4, this.jailBasePos.z);
    this.jailCage.rotation.set(0, 0, 0);
    this.jailAnim = { mode: 'slam', elapsed: 0, duration: 0.62 };
    this.jailSirenTimer = 2.8;
    this.jailSirenGroup.visible = true;
    if (this.cameraMode === 'auto') this.focusCameraOnTile(10);
  }

  triggerJailShake() {
    this.jailCage.visible = true;
    this.jailAnim = { mode: 'shake', elapsed: 0, duration: 0.65 };
    this.jailSirenTimer = Math.max(this.jailSirenTimer, 1.1);
    this.jailSirenGroup.visible = true;
  }

  triggerJailEscape(stillHasPrisoners = false) {
    this.spawnShockwave(this.jailBasePos, 0x22c55e, 3.0);
    this.spawnBurst(new THREE.Vector3(this.jailBasePos.x, BOARD_TOP_Y + 0.85, this.jailBasePos.z), 0xfacc15, 26);
    if (!stillHasPrisoners) {
      this.jailAnim = { mode: 'lift', elapsed: 0, duration: 0.7 };
    }
  }

  triggerClubParty(tileId) {
    const tr = this.getTileTransform(tileId);
    const palettes = {
      5:  [0xfacc15, 0xf59e0b], // Privé gold VIP
      15: [0x22d3ee, 0xec4899], // La B3 neon cyan + magenta
      25: [0xc084fc, 0x38bdf8]  // Club Kristal crystal violet + ice blue
    };
    const [c1, c2] = palettes[tileId] || [0xfacc15, 0xec4899];
    this.clubBeamMat1.color.setHex(c1);
    this.clubBeamMat2.color.setHex(c2);
    this.clubSpotlightGroup.position.set(tr.x, BOARD_TOP_Y, tr.z);
    this.clubSpotlightGroup.visible = true;
    this.clubPartyAnim = { elapsed: 0, duration: 2.8 };
    this.spawnShockwave(new THREE.Vector3(tr.x, BOARD_TOP_Y, tr.z), c1, 2.8);
    this.scheduleFxTimeout(() => this.spawnShockwave(new THREE.Vector3(tr.x, BOARD_TOP_Y, tr.z), c2, 3.2), 220);
    this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.7, tr.z), c1, 20);
    this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.9, tr.z), c2, 16);
  }

  triggerCardDraw3D(isChance, onDone) {
    if (this.cardAnim && this.cardAnim.mesh) {
      this.scene.remove(this.cardAnim.mesh);
      this.disposeObject3D(this.cardAnim.mesh);
    }
    const col = isChance ? 0xf97316 : 0xfacc15;
    const cardMesh = new THREE.Mesh(
      this.sharedFxGeos.card,
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, roughness: 0.25 })
    );
    const start = new THREE.Vector3(isChance ? 2.2 : -2.2, BOARD_TOP_Y + 0.28, isChance ? -2.2 : 2.2);
    cardMesh.position.copy(start);
    this.scene.add(cardMesh);
    this.spawnBurst(start.clone().add(new THREE.Vector3(0, 0.2, 0)), col, 16);
    this.cardAnim = { mesh: cardMesh, start, elapsed: 0, duration: 0.68, onDone };
  }

  spawnShockwave(worldPos, colorHex = 0xfacc15, maxScale = 2.4) {
    const mesh = new THREE.Mesh(
      this.sharedFxGeos.ring,
      new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(worldPos.x, BOARD_TOP_Y + 0.03, worldPos.z);
    this.scene.add(mesh);
    this.shockwaves.push({ mesh, elapsed: 0, duration: 0.62, maxScale });
  }

  bounceTile(tileId, delay = 0) {
    const mesh = this.tileById[tileId];
    if (!mesh) return;
    this.tileBounces.push({ mesh, baseY: BOARD_TOP_Y + 0.004, elapsed: -delay, duration: 0.46 });
  }

  celebratePurchase(tileId, colorHex) {
    const tr = this.getTileTransform(tileId);
    const pos = new THREE.Vector3(tr.x, BOARD_TOP_Y, tr.z);
    this.bounceTile(tileId, 0);
    this.spawnShockwave(pos, colorHex, 2.5);
    this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.55, tr.z), colorHex, 16);
  }

  celebrateMonopoly(tileIds, colorHex) {
    tileIds.forEach((id, idx) => {
      this.bounceTile(id, idx * 0.12);
      this.scheduleFxTimeout(() => {
        const tr = this.getTileTransform(id);
        this.spawnShockwave(new THREE.Vector3(tr.x, BOARD_TOP_Y, tr.z), colorHex, 2.9);
        this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.65, tr.z), 0xfacc15, 16);
      }, idx * 140);
    });
  }

  triggerMortgageFlip(tileId, mortgaged) {
    const mesh = this.tileById[tileId];
    if (!mesh) return;
    const tr = this.getTileTransform(tileId);
    const col = mortgaged ? 0xef4444 : 0x38bdf8;
    this.tileFlips.push({ mesh, baseY: BOARD_TOP_Y + 0.004, baseRotX: -Math.PI / 2, elapsed: 0, duration: 0.56 });
    this.spawnShockwave(new THREE.Vector3(tr.x, BOARD_TOP_Y, tr.z), col, 2.4);
    this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.35, tr.z), col, 12);
  }

  triggerHouseDemolish(tileId) {
    const tr = this.getTileTransform(tileId);
    this.bounceTile(tileId, 0);
    this.spawnShockwave(new THREE.Vector3(tr.x, BOARD_TOP_Y, tr.z), 0x94a3b8, 2.1);
    this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.35, tr.z), 0xcbd5e1, 12);
    this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.25, tr.z), 0x92400e, 6);
  }

  triggerBankruptcy(playerId) {
    const mesh = this.tokenMeshes[playerId];
    if (!mesh) return;
    const pos = mesh.position.clone();
    if (this.cameraMode === 'auto') {
      const len = Math.hypot(pos.x, pos.z) || 1;
      this.setAutoCameraGoal(
        new THREE.Vector3(pos.x * 0.4 + (pos.x / len) * 8.2, 7.6, pos.z * 0.4 + (pos.z / len) * 8.2),
        new THREE.Vector3(pos.x * 0.6, 0.5, pos.z * 0.6)
      );
    }
    this.spawnShockwave(pos, 0xdc2626, 3.2);
    this.spawnBurst(pos.clone().add(new THREE.Vector3(0, 0.45, 0)), 0x475569, 18);
    this.spawnBurst(pos.clone().add(new THREE.Vector3(0, 0.55, 0)), 0xdc2626, 12);
    mesh.visible = true;
    this.bankruptAnims.push({ mesh, playerId, startY: pos.y, elapsed: 0, duration: 1.05 });
  }

  spawnMoneyTransfer(fromPos, toPos, count = 7, colorHex = 0x22c55e) {
    const n = this.quality === 'eco' ? Math.max(3, Math.ceil(count * 0.6)) : count;
    const geo = this.sharedFxGeos.bill;
    for (let i = 0; i < n; i++) {
      const mat = this.getFxBillMat(colorHex, i % 3 === 0);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(fromPos);
      mesh.visible = false;
      this.scene.add(mesh);
      this.flyingBills.push({
        mesh,
        start: fromPos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.35, 0.35, (Math.random() - 0.5) * 0.35)),
        end: toPos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.35, 0.35, (Math.random() - 0.5) * 0.35)),
        peak: 1.9 + Math.random() * 1.1,
        elapsed: -i * 0.065,
        duration: 0.72 + Math.random() * 0.16,
        spinX: (Math.random() - 0.5) * 10,
        spinY: (Math.random() - 0.5) * 9,
        spinZ: (Math.random() - 0.5) * 10
      });
    }
  }

  spawnCoinFountain(tileId, count = 16) {
    const n = this.quality === 'eco' ? Math.max(6, Math.ceil(count * 0.5)) : count;
    const tr = this.getTileTransform(tileId);
    const geo = this.sharedFxGeos.coin;
    const mat = this.sharedFxMats.coin;
    const origin = new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.35, tr.z);
    for (let i = 0; i < n; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(origin);
      this.scene.add(mesh);
      const a = Math.random() * Math.PI * 2;
      const spd = 0.9 + Math.random() * 1.7;
      this.flyingCoins.push({
        mesh,
        vel: new THREE.Vector3(Math.cos(a) * spd, 3.2 + Math.random() * 2.2, Math.sin(a) * spd),
        life: 0,
        maxLife: 1.15 + Math.random() * 0.35
      });
    }
    this.spawnShockwave(new THREE.Vector3(tr.x, BOARD_TOP_Y, tr.z), 0xfacc15, 2.7);
  }

  getPlayerWorldPos(playerId) {
    const m = this.tokenMeshes[playerId];
    return m ? m.position.clone() : new THREE.Vector3(0, BOARD_TOP_Y + 0.4, 0);
  }

  getTileWorldPos(tileId) {
    const tr = this.getTileTransform(tileId);
    return new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.55, tr.z);
  }

  projectToScreen(worldPos) {
    const v = worldPos.clone().project(this.camera);
    const rect = this.renderer.domElement.getBoundingClientRect();
    return {
      x: rect.left + (v.x * 0.5 + 0.5) * rect.width,
      y: rect.top + (-v.y * 0.5 + 0.5) * rect.height
    };
  }

  createTokenMesh(tokenIdx, colorHex) {
    return createMonopolyTokenMesh(tokenIdx, colorHex);
  }

  syncPlayers(players, activePlayerId) {
    this.activePlayerId = activePlayerId;
    const existingIds = new Set(players.map(p => p.id));
    Object.keys(this.tokenMeshes).forEach((k) => {
      if (!existingIds.has(Number(k))) {
        const oldMesh = this.tokenMeshes[k];
        this.scene.remove(oldMesh);
        this.disposeObject3D(oldMesh);
        delete this.tokenMeshes[k];
      }
    });

    const slotMap = {};
    let anyInJail = false;
    players.forEach((p) => {
      if (p.bankrupt) {
        const isDying = this.bankruptAnims.some(b => b.playerId === p.id);
        if (this.tokenMeshes[p.id] && !isDying) this.tokenMeshes[p.id].visible = false;
        return;
      }
      if (p.inJail) anyInJail = true;
      if (!this.tokenMeshes[p.id]) {
        const mesh = this.createTokenMesh(p.tokenIdx, p.hex);
        const startPos = this.getSlotPosition(p.pos, p.inJail, 0);
        mesh.position.copy(startPos);
        mesh.userData.basePos = startPos.clone();
        this.scene.add(mesh);
        this.tokenMeshes[p.id] = mesh;
      }
      this.tokenMeshes[p.id].visible = true;
      this.tokenMeshes[p.id].userData.inJail = !!p.inJail;
      this.tokenMeshes[p.id].userData.playerId = p.id;
      const key = `${p.pos}_${p.inJail ? 'J' : 'N'}`;
      if (!slotMap[key]) slotMap[key] = [];
      slotMap[key].push(p);
    });

    Object.values(slotMap).forEach((group) => {
      group.forEach((p, idx) => {
        const mesh = this.tokenMeshes[p.id];
        if (!this.isPlayerHopping(p.id)) {
          const target = this.getSlotPosition(p.pos, p.inJail, idx);
          mesh.userData.basePos = target.clone();
          if (!p.inJail) {
            mesh.position.lerp(target, 0.35);
            if (mesh.position.distanceTo(target) < 0.02) mesh.position.copy(target);
          } else {
            mesh.position.x = target.x;
            mesh.position.z = target.z;
          }
        }
      });
    });

    // Keep 3D iron jail cage visible whenever anyone is detained in IES Gonzalo Nazareno
    if (this.jailCage && !this.jailAnim) {
      this.jailCage.visible = anyInJail;
      if (anyInJail) this.jailCage.position.copy(this.jailBasePos);
    }

    const activeP = players.find(p => p.id === activePlayerId && !p.bankrupt);
    if (activeP && this.tokenMeshes[activeP.id]) {
      this.activeHalo.visible = true;
      this.activeHalo.material.color.setHex(activeP.hex);
      const mp = this.tokenMeshes[activeP.id].position;
      this.activeHalo.position.set(mp.x, BOARD_TOP_Y + 0.028, mp.z);
    } else {
      this.activeHalo.visible = false;
    }
  }

  getSlotPosition(tileId, inJail, slotIndex) {
    const tr = this.getTileTransform(tileId);
    const isCorner = tileId === 0 || tileId === 20 || tileId === 30;
    const offsets = isCorner
      ? [[-0.36, -0.32], [0.36, -0.32], [-0.36, 0.34], [0.36, 0.34]]
      : [[-0.24, -0.18], [0.24, -0.18], [-0.24, 0.24], [0.24, 0.24]];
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

  animateTokenStep(playerId, toTileId, inJail, slotIndex, onDone, isLongJump = false, speedMult = 1) {
    const mesh = this.tokenMeshes[playerId];
    if (!mesh) { if (onDone) onDone(); return; }
    const start = mesh.position.clone();
    const end = this.getSlotPosition(toTileId, inJail, slotIndex);
    if (this.cameraMode === 'auto') this.focusCameraOnTile(toTileId);
    const dist = start.distanceTo(end);
    const longMove = isLongJump || inJail || dist > 2.6;
    const mult = Math.max(0.5, speedMult || 1);
    const duration = (longMove ? 0.85 : 0.36) / mult;
    const peak = longMove ? 1.85 : 0.56;
    const dirYaw = Math.atan2(end.x - start.x, end.z - start.z);
    this.hopAnims.push({ playerId, mesh, start, end, dirYaw, elapsed: 0, duration, peak, onDone });
  }

  focusCameraOnTile(tileId) {
    const tr = this.getTileTransform(tileId);
    const target = new THREE.Vector3(tr.x * 0.52, 0.45, tr.z * 0.52);
    const len = Math.hypot(tr.x, tr.z) || 1;
    this.setAutoCameraGoal(
      new THREE.Vector3(tr.x * 0.35 + (tr.x / len) * 9.2, 8.8, tr.z * 0.35 + (tr.z / len) * 9.2),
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
      this.setAutoCameraGoal(new THREE.Vector3(0, 16.2, 14.8), new THREE.Vector3(0, 0.25, 1.55));
    } else if (mode === 'street') {
      // Dramatic low street-level glide looking across the central 3D city of Dos Hermanas!
      this.setAutoCameraGoal(new THREE.Vector3(-4.8, 4.4, 8.8), new THREE.Vector3(0.4, 0.9, -0.6));
    } else {
      this.focusCameraOnTile(activeTileId);
    }
  }

  setTheme(themeId) {
    this.theme = themeId;
    this.lastBgAz = null;
    this.lastBgPol = null;
    const isDark = themeId === 'night' || themeId === 'galaxy';
    const isSunset = themeId === 'sunset';
    this.isNight = isDark;

    if (this.bgLayerEls) {
      Object.entries(this.bgLayerEls).forEach(([k, el]) => {
        if (el) el.classList.toggle('active', k === themeId);
      });
    }
    this.cosmicAura.visible = themeId === 'galaxy';
    if (this.ambientSparkles) {
      this.ambientSparkles.visible = this.quality !== 'eco' || isDark;
    }

    if (themeId === 'galaxy') {
      this.scene.environmentIntensity = 0.35;
      this.ambientSparklesMat.opacity = 0.85;
      this.ambientSparklesMat.size = 0.55;
      this.hemiLight.color.setHex(0x818cf8);
      this.hemiLight.groundColor.setHex(0x1e1b4b);
      this.hemiLight.intensity = 0.75;
      this.sunLight.color.setHex(0xc4b5fd);
      this.sunLight.intensity = 0.88;
      this.sunLight.position.set(12, 22, 11);
      this.nightLights.forEach(l => l.intensity = 2.9);
      this.nightEmissives.forEach(e => e.mat.emissiveIntensity = e.night);
    } else if (themeId === 'night') {
      this.scene.environmentIntensity = 0.28;
      this.ambientSparklesMat.opacity = 0.68;
      this.ambientSparklesMat.size = 0.44;
      this.hemiLight.color.setHex(0x3b4d8c);
      this.hemiLight.groundColor.setHex(0x111827);
      this.hemiLight.intensity = 0.6;
      this.sunLight.color.setHex(0x93c5fd);
      this.sunLight.intensity = 0.64;
      this.sunLight.position.set(12, 22, 11);
      this.nightLights.forEach(l => l.intensity = 2.7);
      this.nightEmissives.forEach(e => e.mat.emissiveIntensity = e.night);
    } else if (isSunset) {
      this.scene.environmentIntensity = 0.54;
      this.ambientSparklesMat.opacity = 0.38;
      this.ambientSparklesMat.size = 0.4;
      this.hemiLight.color.setHex(0xffd29d);
      this.hemiLight.groundColor.setHex(0x6b3a2e);
      this.hemiLight.intensity = 0.88;
      this.sunLight.color.setHex(0xffa952);
      this.sunLight.intensity = 1.92;
      this.sunLight.position.set(-14, 13, -14);
      this.nightLights.forEach(l => l.intensity = 1.0);
      this.nightEmissives.forEach(e => e.mat.emissiveIntensity = (e.day + e.night) * 0.48);
    } else {
      this.scene.environmentIntensity = 0.6;
      this.ambientSparklesMat.opacity = 0.22;
      this.ambientSparklesMat.size = 0.34;
      this.hemiLight.color.setHex(0xf5faff);
      this.hemiLight.groundColor.setHex(0x8b7153);
      this.hemiLight.intensity = 0.85;
      this.sunLight.color.setHex(0xfff1d6);
      this.sunLight.intensity = 2.05;
      this.sunLight.position.set(12, 22, 11);
      this.nightLights.forEach(l => l.intensity = 0);
      this.nightEmissives.forEach(e => e.mat.emissiveIntensity = e.day);
    }
  }

  setTimeOfDay(night) {
    this.setTheme(night ? 'night' : 'day');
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
          this.clearHouseGroup(hg);
          hg.userData.count = info.houses;
          const tr = this.getTileTransform(tile.id);
          const bandZ = -tr.d * 0.37;

          if (info.houses === 5) {
            const hotel = this.createHotelMesh();
            hotel.position.set(0, 0, bandZ);
            hg.add(hotel);
            this.triggerDropAnim(hotel, 0);
            this.bounceTile(tile.id, 0);
            this.spawnShockwave(new THREE.Vector3(tr.x, BOARD_TOP_Y, tr.z), 0xfacc15, 3.0);
            this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.55, tr.z), 0xdc2626, 20);
            this.spawnBurst(new THREE.Vector3(tr.x, BOARD_TOP_Y + 0.45, tr.z), 0xfacc15, 16);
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

  createHouseMesh() {
    const g = new THREE.Group();
    const walls = new THREE.Mesh(
      new RoundedBoxGeometry(0.18, 0.17, 0.18, 2, 0.015),
      new THREE.MeshStandardMaterial({ color: 0xfef9ef, roughness: 0.68 })
    );
    walls.position.y = 0.085; walls.castShadow = true; g.add(walls);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.12, 4),
      new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.48 }));
    roof.rotation.y = Math.PI / 4; roof.position.y = 0.23; roof.castShadow = true; g.add(roof);
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.04), new THREE.MeshStandardMaterial({ color: 0xb94a2c })).translateX(0.05).translateY(0.26).translateZ(-0.03));
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.02), new THREE.MeshStandardMaterial({ color: 0x78350f })).translateX(-0.035).translateY(0.045).translateZ(0.09));
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.9 })).translateX(0.045).translateY(0.1).translateZ(0.09));
    return g;
  }

  createHotelMesh() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new RoundedBoxGeometry(0.46, 0.44, 0.26, 2, 0.02),
      new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.38 })
    );
    body.position.y = 0.22; body.castShadow = true; g.add(body);
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.88, roughness: 0.18 });
    const winMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.0 });
    g.add(new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.06, 0.3, 2, 0.015), goldMat).translateY(0.46));
    g.add(new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.05, 0.1, 2, 0.01), goldMat).translateY(0.12).translateZ(0.15));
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
    const n = this.quality === 'eco' ? Math.max(5, Math.ceil(count * 0.45)) : Math.ceil(count * 0.75);
    const geo = this.sharedFxGeos.particle;
    const mat = this.getFxParticleMat(colorHex);
    for (let i = 0; i < n; i++) {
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
      this.scheduleFxTimeout(() => {
        this.spawnBurst(new THREE.Vector3((Math.random() - 0.5) * 6, 1.8, (Math.random() - 0.5) * 6), colors[i % colors.length], 20);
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

  isBusyAnimating() {
    return !!(
      this.userInteracting ||
      this.diceAnim ||
      this.cardAnim ||
      this.jailAnim ||
      this.clubPartyAnim ||
      this.hopAnims.length > 0 ||
      this.dropAnims.length > 0 ||
      this.particles.length > 0 ||
      this.flyingBills.length > 0 ||
      this.flyingCoins.length > 0 ||
      this.shockwaves.length > 0 ||
      this.tileBounces.length > 0 ||
      this.tileFlips.length > 0 ||
      this.bankruptAnims.length > 0 ||
      this.camera.position.distanceToSquared(this.camGoalPos) > 0.04
    );
  }

  animate(now = 0) {
    requestAnimationFrame((ts) => this.animate(ts));
    // Pause completely when tab is hidden -> 0% CPU/GPU in background!
    if (this.isTabHidden) return;

    // Smart adaptive frame pacing:
    // - Eco: smooth 30 FPS cap (halves GPU & battery load!)
    // - Normal: full 60 FPS during dice/hops/drag/camera moves, calmly drops to 28 FPS when idle!
    // - High: full 60 FPS always
    const busy = this.isBusyAnimating();
    let targetInterval = 0;
    if (this.quality === 'eco') {
      targetInterval = busy ? 32 : 42; // ~30 FPS active / ~24 FPS idle
    } else if (this.quality === 'normal') {
      targetInterval = busy ? 0 : 35;  // 60 FPS active / ~28 FPS idle
    }
    if (targetInterval > 0 && this.lastRenderTime > 0 && (now - this.lastRenderTime) < targetInterval) {
      return;
    }
    this.lastRenderTime = now;

    const dt = Math.min(this.clock.getDelta(), 0.065);
    const t = this.clock.elapsedTime;

    for (const cb of this.animatedCallbacks) cb(t, this.isNight);

    // Dirty-checked 3D camera-linked parallax (only writes DOM style when camera actually moved!)
    const activeBg = this.bgLayerEls && this.bgLayerEls[this.theme];
    if (activeBg) {
      const az = this.controls.getAzimuthalAngle();
      const pol = this.controls.getPolarAngle();
      if (this.lastBgAz === null || Math.abs(az - this.lastBgAz) > 0.0008 || Math.abs(pol - this.lastBgPol) > 0.0008) {
        this.lastBgAz = az;
        this.lastBgPol = pol;
        const px = Math.sin(az) * 2.6;
        const py = (pol - 0.72) * 3.8;
        activeBg.style.transform = `translate3d(${px.toFixed(2)}%, ${py.toFixed(2)}%, 0)`;
      }
    }
    if (this.ambientSparkles.visible) {
      this.ambientSparkles.rotation.y = t * 0.016;
    }

    // Shooting stars (estrellas fugaces) in Night & Galaxy modes
    const showMeteors = this.theme === 'galaxy' || this.theme === 'night';
    this.shootingStars.forEach((s) => {
      if (!showMeteors) { s.mat.opacity = 0; return; }
      s.timer -= dt;
      if (s.timer <= 0) {
        const ang = (Math.random() - 0.5) * 1.8;
        s.start.set(Math.sin(ang) * 26, 6 + Math.random() * 14, -22 - Math.random() * 16);
        s.dir.set(14 + Math.random() * 8, -4 - Math.random() * 4, (Math.random() - 0.5) * 4);
        s.mesh.position.copy(s.start);
        s.mesh.lookAt(s.start.clone().add(s.dir));
        s.mesh.rotateY(Math.PI / 2);
        s.timer = 4.5 + Math.random() * 5.5;
        s.age = 0;
      }
      if (s.age !== undefined && s.age < s.duration) {
        s.age += dt;
        const u = s.age / s.duration;
        s.mesh.position.copy(s.start).addScaledVector(s.dir, u);
        s.mat.opacity = Math.sin(u * Math.PI) * 0.92;
      } else {
        s.mat.opacity = 0;
      }
    });

    // Living 3D Tokens (Monopoly Plus idle personality + pacing prisoners inside IES Gonzalo Nazareno!)
    Object.values(this.tokenMeshes).forEach(g => {
      g.children.forEach(c => { if (c.userData.spin) c.rotation.y = t * 2.2; });
      if (!g.visible || this.isPlayerHopping(g.userData.playerId)) return;
      const base = g.userData.basePos;
      if (g.userData.inJail && base) {
        const phase = t * 3.4 + (g.userData.playerId || 0) * 1.7;
        g.position.x = base.x + Math.sin(phase) * 0.06;
        g.position.z = base.z + Math.cos(phase * 0.7) * 0.04;
        g.position.y = BOARD_TOP_Y + Math.max(0, Math.sin(phase * 2.2)) * 0.075;
        g.rotation.z = Math.sin(phase * 2.2) * 0.14;
        g.rotation.y = Math.sin(phase * 0.8) * 0.55;
      } else if (g.userData.playerId === this.activePlayerId && base) {
        g.position.y = BOARD_TOP_Y + (Math.sin(t * 3.8) * 0.5 + 0.5) * 0.07;
        g.rotation.z = Math.sin(t * 2.1) * 0.045;
      } else if (base) {
        g.position.y = BOARD_TOP_Y;
        g.rotation.z *= 0.85;
      }
    });
    if (this.activeHalo.visible) {
      const s = 1 + Math.sin(t * 5) * 0.12;
      this.activeHalo.scale.set(s, s, 1);
      if (this.activePlayerId !== null && this.tokenMeshes[this.activePlayerId]) {
        const mp = this.tokenMeshes[this.activePlayerId].position;
        this.activeHalo.position.set(mp.x, BOARD_TOP_Y + 0.028, mp.z);
      }
    }

    // 3D Iron Jail Cage Slam / Rattle / Lift + Flashing Emissive Detention Sirens
    if (this.jailAnim && this.jailCage) {
      const j = this.jailAnim;
      j.elapsed += dt;
      const u = Math.min(1, j.elapsed / j.duration);
      if (j.mode === 'slam') {
        const drop = u < 0.72
          ? Math.pow(u / 0.72, 2.2)
          : 1 - Math.sin(((u - 0.72) / 0.28) * Math.PI) * 0.08;
        this.jailCage.position.set(
          this.jailBasePos.x,
          THREE.MathUtils.lerp(BOARD_TOP_Y + 4.4, BOARD_TOP_Y, drop),
          this.jailBasePos.z
        );
        if (u >= 0.72 && !j.impacted) {
          j.impacted = true;
          this.spawnShockwave(this.jailBasePos, 0xf97316, 2.8);
          this.spawnBurst(new THREE.Vector3(this.jailBasePos.x, BOARD_TOP_Y + 0.2, this.jailBasePos.z), 0xf97316, 14);
        }
        if (u >= 1) {
          this.jailCage.position.copy(this.jailBasePos);
          this.jailAnim = null;
        }
      } else if (j.mode === 'shake') {
        const decay = 1 - u;
        this.jailCage.position.x = this.jailBasePos.x + Math.sin(u * Math.PI * 12) * 0.09 * decay;
        this.jailCage.rotation.z = Math.sin(u * Math.PI * 12) * 0.08 * decay;
        if (u >= 1) {
          this.jailCage.position.copy(this.jailBasePos);
          this.jailCage.rotation.set(0, 0, 0);
          this.jailAnim = null;
        }
      } else if (j.mode === 'lift') {
        const ease = u * u;
        this.jailCage.position.y = BOARD_TOP_Y + ease * 5.2;
        this.jailCage.rotation.y = ease * 1.4;
        if (u >= 1) {
          this.jailCage.visible = false;
          this.jailCage.position.copy(this.jailBasePos);
          this.jailCage.rotation.set(0, 0, 0);
          this.jailAnim = null;
        }
      }
    }
    if (this.jailSirenTimer > 0 && this.jailSirenGroup) {
      this.jailSirenTimer = Math.max(0, this.jailSirenTimer - dt);
      this.jailSirenGroup.rotation.y = t * 9.0;
      const flash = Math.sin(t * 22) > 0;
      if (this.jailDomeMatR) this.jailDomeMatR.emissiveIntensity = flash ? 4.2 : 0.4;
      if (this.jailDomeMatB) this.jailDomeMatB.emissiveIntensity = flash ? 0.4 : 4.2;
      if (this.jailSirenTimer <= 0) {
        this.jailSirenGroup.visible = false;
      }
    }

    // 3D Club VIP Party Sweeping Spotlights (Privé, La B3, Club Kristal)
    if (this.clubPartyAnim && this.clubSpotlightGroup) {
      this.clubPartyAnim.elapsed += dt;
      const u = Math.min(1, this.clubPartyAnim.elapsed / this.clubPartyAnim.duration);
      const fade = u < 0.15 ? u / 0.15 : u > 0.8 ? (1 - u) / 0.2 : 1;
      this.clubBeamMat1.opacity = fade * 0.34;
      this.clubBeamMat2.opacity = fade * 0.34;
      this.clubBeam1.rotation.z = Math.sin(t * 5.2) * 0.42;
      this.clubBeam1.rotation.x = Math.cos(t * 3.8) * 0.28;
      this.clubBeam2.rotation.z = -Math.sin(t * 5.2 + 0.8) * 0.42;
      this.clubBeam2.rotation.x = -Math.cos(t * 3.8 + 0.8) * 0.28;
      if (u >= 1) {
        this.clubSpotlightGroup.visible = false;
        this.clubPartyAnim = null;
      }
    }

    // 3D Flying Chance / Caja Nazarena Card
    if (this.cardAnim) {
      const c = this.cardAnim;
      c.elapsed += dt;
      const u = Math.min(1, c.elapsed / c.duration);
      const ease = 1 - Math.pow(1 - u, 3);
      c.mesh.position.set(
        THREE.MathUtils.lerp(c.start.x, 0, ease),
        BOARD_TOP_Y + 0.3 + Math.sin(u * Math.PI * 0.82) * 3.8,
        THREE.MathUtils.lerp(c.start.z, 1.4, ease)
      );
      c.mesh.rotation.y = ease * Math.PI * 3;
      c.mesh.rotation.x = ease * Math.PI * 0.45;
      const sc = 1 + ease * 0.9;
      c.mesh.scale.set(sc, sc, sc);
      if (u >= 1) {
        this.scene.remove(c.mesh);
        this.disposeObject3D(c.mesh);
        const cb = c.onDone;
        this.cardAnim = null;
        if (cb) cb();
      }
    }

    // 3D Expanding Shockwave Rings (preserve shared ring geometry!)
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.elapsed += dt;
      const u = Math.min(1, sw.elapsed / sw.duration);
      const ease = 1 - Math.pow(1 - u, 2.5);
      const sc = 0.7 + ease * sw.maxScale;
      sw.mesh.scale.set(sc, sc, 1);
      sw.mesh.material.opacity = (1 - u) * 0.85;
      if (u >= 1) {
        this.scene.remove(sw.mesh);
        if (sw.mesh.material && !sw.mesh.material.userData?.shared) sw.mesh.material.dispose();
        this.shockwaves.splice(i, 1);
      }
    }

    // 3D Tile Bounce Celebration
    for (let i = this.tileBounces.length - 1; i >= 0; i--) {
      const tb = this.tileBounces[i];
      tb.elapsed += dt;
      if (tb.elapsed < 0) continue;
      const u = Math.min(1, tb.elapsed / tb.duration);
      tb.mesh.position.y = tb.baseY + Math.sin(u * Math.PI) * 0.24;
      if (u >= 1) {
        tb.mesh.position.y = tb.baseY;
        this.tileBounces.splice(i, 1);
      }
    }

    // 3D Mortgage / Unmortgage Tile Pop & Flip
    for (let i = this.tileFlips.length - 1; i >= 0; i--) {
      const tf = this.tileFlips[i];
      tf.elapsed += dt;
      const u = Math.min(1, tf.elapsed / tf.duration);
      tf.mesh.position.y = tf.baseY + Math.sin(u * Math.PI) * 0.42;
      tf.mesh.rotation.x = tf.baseRotX + Math.sin(u * Math.PI) * 0.55;
      if (u >= 1) {
        tf.mesh.position.y = tf.baseY;
        tf.mesh.rotation.x = tf.baseRotX;
        this.tileFlips.splice(i, 1);
      }
    }

    // 3D Bankruptcy Token Dramatic Spin & Shrink Exit
    for (let i = this.bankruptAnims.length - 1; i >= 0; i--) {
      const ba = this.bankruptAnims[i];
      ba.elapsed += dt;
      const u = Math.min(1, ba.elapsed / ba.duration);
      ba.mesh.position.y = ba.startY + Math.sin(u * Math.PI * 0.6) * 0.9 - u * 0.25;
      ba.mesh.rotation.y += dt * 16;
      const sc = Math.max(0.01, 1 - u * u);
      ba.mesh.scale.set(sc, sc, sc);
      if (u >= 1) {
        ba.mesh.visible = false;
        ba.mesh.scale.set(1, 1, 1);
        this.bankruptAnims.splice(i, 1);
      }
    }

    // 3D Flying Monopoly Banknotes
    for (let i = this.flyingBills.length - 1; i >= 0; i--) {
      const b = this.flyingBills[i];
      b.elapsed += dt;
      if (b.elapsed < 0) continue;
      b.mesh.visible = true;
      const u = Math.min(1, b.elapsed / b.duration);
      const smooth = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      b.mesh.position.lerpVectors(b.start, b.end, smooth);
      b.mesh.position.y += Math.sin(u * Math.PI) * b.peak;
      b.mesh.rotation.x += b.spinX * dt;
      b.mesh.rotation.y += b.spinY * dt;
      b.mesh.rotation.z += b.spinZ * dt;
      if (u >= 1) {
        this.scene.remove(b.mesh);
        if (b.mesh.material && !b.mesh.material.userData?.shared) b.mesh.material.dispose();
        this.flyingBills.splice(i, 1);
      }
    }

    // 3D Spinning Gold Coins Fountain
    for (let i = this.flyingCoins.length - 1; i >= 0; i--) {
      const c = this.flyingCoins[i];
      c.life += dt;
      c.vel.y -= 10.5 * dt;
      c.mesh.position.addScaledVector(c.vel, dt);
      c.mesh.rotation.x += 12 * dt;
      c.mesh.rotation.z += 7 * dt;
      if (c.mesh.position.y < BOARD_TOP_Y + 0.04) {
        c.mesh.position.y = BOARD_TOP_Y + 0.04;
        c.vel.y *= -0.45;
        c.vel.x *= 0.72;
        c.vel.z *= 0.72;
      }
      if (c.life >= c.maxLife) {
        this.scene.remove(c.mesh);
        if (c.mesh.material && !c.mesh.material.userData?.shared) c.mesh.material.dispose();
        this.flyingCoins.splice(i, 1);
      }
    }

    if (this.diceAnim) {
      const a = this.diceAnim;
      a.elapsed += dt;
      const u = Math.min(1, a.elapsed / a.duration);
      const easeOut = 1 - Math.pow(1 - u, 2.6);
      const bounce = u < 0.52
        ? Math.sin((u / 0.52) * Math.PI) * 2.15
        : u < 0.80
        ? Math.sin(((u - 0.52) / 0.28) * Math.PI) * 0.68
        : Math.sin(((u - 0.80) / 0.20) * Math.PI) * 0.16;

      [0, 1].forEach((i) => {
        const m = this.diceMeshes[i];
        m.position.lerpVectors(a.starts[i], a.targets[i].pos, easeOut);
        m.position.y = a.targets[i].pos.y + bounce;
        const targetEuler = this.getEulerForDieFace(a.targets[i].num, a.targets[i].yaw);
        if (u < 0.74) {
          const spin = (1 - u) * 9.5;
          m.rotation.set(a.startRots[i].x + spin, a.startRots[i].y + spin * 1.2, a.startRots[i].z + spin * 0.75, 'YXZ');
        } else {
          const settle = (u - 0.74) / 0.26;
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
      const smoothU = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      h.mesh.position.lerpVectors(h.start, h.end, smoothU);
      h.mesh.position.y = BOARD_TOP_Y + Math.sin(u * Math.PI) * h.peak;
      if (h.dirYaw !== undefined) {
        h.mesh.rotation.y = h.dirYaw;
      }
      h.mesh.rotation.x = Math.sin(u * Math.PI) * 0.16;
      const stretch = 1 + Math.sin(u * Math.PI) * 0.11;
      h.mesh.scale.set(1 / Math.sqrt(stretch), stretch, 1 / Math.sqrt(stretch));
      if (u >= 1) {
        h.mesh.position.copy(h.end);
        h.mesh.rotation.x = 0;
        h.mesh.scale.set(1, 1, 1);
        this.spawnShockwave(h.end, 0xffffff, 1.05);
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
      if (p.life >= p.maxLife) {
        this.scene.remove(p.mesh);
        if (p.mesh.material && !p.mesh.material.userData?.shared) p.mesh.material.dispose();
        this.particles.splice(i, 1);
      }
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
