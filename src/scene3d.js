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

const TILE_W = 1.1;
const CORNER_S = 1.65;
const TILE_D = 1.65;
const BOARD_SIZE = 2 * CORNER_S + 9 * TILE_W; // 13.2
const HALF = BOARD_SIZE / 2; // 6.6
const RING_COORD = HALF - CORNER_S / 2; // 5.775
const BOARD_TOP_Y = 0.22;

export class Monopoly3DScene {
  constructor(container, onTileClick) {
    this.container = container;
    this.onTileClick = onTileClick;
    this.isNight = false;
    this.cameraMode = 'overview';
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

    this.camGoalPos = new THREE.Vector3(0, 14.8, 13.0);
    this.camGoalTarget = new THREE.Vector3(0, 0.3, 0.1);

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
    this.initInteraction();

    this.clock = new THREE.Clock();
    this.animate();
  }

  initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xd8e8f5, 0.0055);

    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(40, w / h, 0.2, 160);
    this.camera.position.set(0, 15.2, 13.4);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.container.appendChild(this.renderer.domElement);

    // Real IBL Reflections (gold, brass, chrome, crystal, water, glass!) with crisp native MSAA
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.58;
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

  initLightsAndEnvironment() {
    this.theme = 'day';
    this.skyTextures = {
      day: createSkyTexture('day'),
      sunset: createSkyTexture('sunset'),
      night: createSkyTexture('night'),
      galaxy: createSkyTexture('galaxy')
    };
    this.skyMat = new THREE.MeshBasicMaterial({ map: this.skyTextures.day, side: THREE.BackSide, fog: false });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(78, 28, 18), this.skyMat);
    this.scene.add(this.skyDome);

    // Moon (Night mode)
    this.moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.5, 18, 18),
      new THREE.MeshBasicMaterial({ color: 0xfef9c3, fog: false })
    );
    this.moonMesh.position.set(-28, 30, -34);
    this.moonMesh.visible = false;
    this.scene.add(this.moonMesh);

    // Golden Sunset Sun (Sunset mode)
    this.sunsetSunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0xffd584, fog: false })
    );
    this.sunsetSunMesh.position.set(-34, 11, -44);
    this.sunsetSunMesh.visible = false;
    this.scene.add(this.sunsetSunMesh);

    // 3D Galaxy Environment Group (Floating Starfield + Distant Ringed Planet + Blue Planet)
    this.galaxyGroup = new THREE.Group();
    this.galaxyGroup.visible = false;

    const starCount = 800;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0x93c5fd),
      new THREE.Color(0xfef08a),
      new THREE.Color(0xe879f9),
      new THREE.Color(0x67e8f9)
    ];
    for (let i = 0; i < starCount; i++) {
      const r = 13 + Math.random() * 34;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi) * 0.6 - 2;
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const col = palette[i % palette.length];
      starCol[i * 3] = col.r; starCol[i * 3 + 1] = col.g; starCol[i * 3 + 2] = col.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.36,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      fog: false
    });
    this.starPoints = new THREE.Points(starGeo, starMat);
    this.galaxyGroup.add(this.starPoints);

    // Distant Ringed Planet (Saturn-style) positioned visibly behind top-left of board!
    const saturn = new THREE.Group();
    saturn.position.set(-13.5, -1.5, -12.5);
    saturn.add(new THREE.Mesh(
      new THREE.SphereGeometry(2.1, 24, 20),
      new THREE.MeshStandardMaterial({ color: 0xe7b97c, roughness: 0.5, metalness: 0.12, emissive: 0x5c3a18, emissiveIntensity: 0.45 })
    ));
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.8, 4.6, 40),
      new THREE.MeshBasicMaterial({ color: 0xfde68a, side: THREE.DoubleSide, transparent: true, opacity: 0.55, fog: false })
    );
    ring.rotation.x = Math.PI * 0.4;
    ring.rotation.y = 0.32;
    saturn.add(ring);
    this.saturnMesh = saturn;
    this.galaxyGroup.add(saturn);

    // Distant Cyan-Blue Cosmic Planet visibly behind top-right of board!
    const icePlanet = new THREE.Mesh(
      new THREE.SphereGeometry(1.4, 20, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4, emissive: 0x0369a1, emissiveIntensity: 0.65 })
    );
    icePlanet.position.set(14.5, -2.0, -11.5);
    this.galaxyGroup.add(icePlanet);

    // Subtle glowing cosmic aura ring beneath the floating board
    const cosmicRing = new THREE.Mesh(
      new THREE.RingGeometry(9.2, 12.2, 64),
      new THREE.MeshBasicMaterial({ color: 0x818cf8, side: THREE.DoubleSide, transparent: true, opacity: 0.18, fog: false })
    );
    cosmicRing.rotation.x = -Math.PI / 2;
    cosmicRing.position.y = -0.45;
    this.galaxyGroup.add(cosmicRing);
    this.scene.add(this.galaxyGroup);

    // Drifting Soft 3D Clouds framing the floating board in Day & Sunset!
    this.clouds = [];
    this.cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, transparent: true, opacity: 0.88 });
    for (let i = 0; i < 10; i++) {
      const cg = new THREE.Group();
      const s = 0.9 + (i % 3) * 0.32;
      cg.add(new THREE.Mesh(new THREE.SphereGeometry(1.05 * s, 10, 8), this.cloudMat));
      cg.add(new THREE.Mesh(new THREE.SphereGeometry(0.8 * s, 10, 8), this.cloudMat).translateX(0.95 * s).translateY(-0.12));
      cg.add(new THREE.Mesh(new THREE.SphereGeometry(0.76 * s, 10, 8), this.cloudMat).translateX(-0.88 * s).translateY(-0.14));
      cg.scale.set(1.3, 0.5, 0.92);
      const ang = (i / 10) * Math.PI * 2;
      const dist = 12.8 + (i % 3) * 3.8;
      cg.position.set(Math.cos(ang) * dist, -2.8 + (i % 3) * 1.4, Math.sin(ang) * dist);
      this.scene.add(cg);
      this.clouds.push({ mesh: cg, speed: 0.014 + (i % 3) * 0.005, ang, dist });
    }

    this.hemiLight = new THREE.HemisphereLight(0xf5faff, 0x8b7153, 0.82);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff1d6, 2.05);
    this.sunLight.position.set(12, 22, 11);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 48;
    const d = 8.5;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0004;
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.DirectionalLight(0x93c5fd, 0.42);
    this.fillLight.position.set(-14, 10, -10);
    this.scene.add(this.fillLight);

    // Rich Interior City Night Lights (Privé, La B3, Club Kristal, Gonzalo Nazareno, Feria, Plaza)
    this.nightLights = [];
    const addNL = (color, x, y, z, dist = 6.5) => {
      const l = new THREE.PointLight(color, 0, dist, 1.5);
      l.position.set(x, y, z);
      this.scene.add(l);
      this.nightLights.push(l);
    };
    addNL(0xf59e0b, 0, 1.8, 3.8);       // Privé gold glow
    addNL(0x22d3ee, -3.8, 1.8, 0);      // La B3 cyan glow
    addNL(0xa855f7, 0, 1.8, -3.8);      // Club Kristal violet glow
    addNL(0xfbbf24, 0, 2.4, 0, 9.0);    // Central Roundabout Plaza
    addNL(0xfb923c, -3.2, 1.8, 2.6);    // IES Gonzalo Nazareno
    addNL(0xfef08a, 3.2, 2.0, -3.2);    // Feria Noria
    addNL(0x38bdf8, -3.0, 1.6, -3.0);   // Parque de la Alquería

    // Subtle compact floating pedestal ring right under the board (never hides the sky/galaxy!)
    this.tableMat = new THREE.MeshStandardMaterial({ color: 0x2c1d13, roughness: 0.72, metalness: 0.12 });
    this.tableMesh = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 7.6, 0.25, 48), this.tableMat);
    this.tableMesh.position.y = -0.5;
    this.tableMesh.visible = false;
    this.scene.add(this.tableMesh);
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

  rollDice3D(d1, d2, onComplete) {
    if (this.cameraMode === 'auto') {
      this.setAutoCameraGoal(new THREE.Vector3(0, 8.6, 7.6), new THREE.Vector3(0, 0.3, 0));
    }
    const targets = [
      { pos: new THREE.Vector3(-0.52, BOARD_TOP_Y + 0.29, 0.12), num: d1, yaw: (Math.random() - 0.5) * 0.9 },
      { pos: new THREE.Vector3(0.52, BOARD_TOP_Y + 0.29, -0.1), num: d2, yaw: (Math.random() - 0.5) * 0.9 }
    ];
    const starts = [new THREE.Vector3(-1.8, 3.6, 1.5), new THREE.Vector3(1.8, 3.8, 1.4)];
    const startRots = [
      new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
      new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6)
    ];
    this.diceAnim = { elapsed: 0, duration: 0.9, starts, targets, startRots, onComplete };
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

  createTokenMesh(tokenIdx, colorHex) {
    const def = TOKEN_CATALOG[tokenIdx] || TOKEN_CATALOG[0];
    const g = new THREE.Group();
    const baseMat = new THREE.MeshStandardMaterial({ color: colorHex, metalness: 0.55, roughness: 0.2 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.92, roughness: 0.14 });

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.09, 20), baseMat);
    ped.position.y = 0.045; ped.castShadow = true; g.add(ped);

    if (def.id === 'olive') {
      const olive = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 14),
        new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.16, metalness: 0.15 }));
      olive.scale.set(0.88, 1.25, 0.88); olive.position.y = 0.29; olive.castShadow = true; g.add(olive);
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.28 })).translateY(0.48).translateZ(0.05));
    } else if (def.id === 'disco') {
      const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 1),
        new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1.0, roughness: 0.04, emissive: 0x7c3aed, emissiveIntensity: 0.35 }));
      ball.position.y = 0.31; ball.castShadow = true; ball.userData.spin = true; g.add(ball);
    } else if (def.id === 'car') {
      const body = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.12, 0.44, 3, 0.03), baseMat);
      body.position.y = 0.16; body.castShadow = true; g.add(body);
      const cabin = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.1, 0.22, 2, 0.025),
        new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.75, roughness: 0.1 }));
      cabin.position.set(0, 0.25, -0.02); g.add(cabin);
      const wMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
      [[-0.12, 0.14], [0.12, 0.14], [-0.12, -0.14], [0.12, -0.14]].forEach(([wx, wz]) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 10), wMat);
        w.rotation.z = Math.PI / 2; w.position.set(wx, 0.11, wz); g.add(w);
      });
    } else if (def.id === 'crown') {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.16, 12), brassMat);
      ring.position.y = 0.19; ring.castShadow = true; g.add(ring);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        g.add(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 6), brassMat).translateX(Math.cos(a) * 0.13).translateY(0.34).translateZ(Math.sin(a) * 0.13));
      }
      g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.07), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.5 })).translateY(0.29));
    } else if (def.id === 'guitar') {
      const wood = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.4 });
      const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.07, 16), wood);
      b1.rotation.x = Math.PI / 2; b1.position.y = 0.21; b1.castShadow = true; g.add(b1);
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.04), new THREE.MeshStandardMaterial({ color: 0x451a03 })).translateY(0.42));
    } else {
      const pack = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.3, 0.16, 3, 0.04), baseMat);
      pack.position.y = 0.24; pack.castShadow = true; g.add(pack);
      g.add(new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.12, 0.06, 2, 0.02), brassMat).translateY(0.19).translateZ(0.1));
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
    this.hopAnims.push({ playerId, mesh, start, end, elapsed: 0, duration: 0.21, peak: inJail ? 1.85 : 0.72, onDone });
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
      this.setAutoCameraGoal(new THREE.Vector3(0, 14.8, 13.0), new THREE.Vector3(0, 0.3, 0.1));
    } else if (mode === 'street') {
      // Dramatic low street-level glide looking across the central 3D city of Dos Hermanas!
      this.setAutoCameraGoal(new THREE.Vector3(-4.8, 4.4, 8.8), new THREE.Vector3(0.4, 0.9, -0.6));
    } else {
      this.focusCameraOnTile(activeTileId);
    }
  }

  setTheme(themeId) {
    this.theme = themeId;
    const isDark = themeId === 'night' || themeId === 'galaxy';
    const isSunset = themeId === 'sunset';
    this.isNight = isDark;

    this.skyMat.map = this.skyTextures[themeId] || this.skyTextures.day;
    this.skyMat.needsUpdate = true;

    this.moonMesh.visible = themeId === 'night';
    this.sunsetSunMesh.visible = isSunset;
    this.galaxyGroup.visible = themeId === 'galaxy';
    this.tableMesh.visible = false;

    // Clouds visibility & tint
    this.clouds.forEach(c => { c.mesh.visible = themeId !== 'galaxy'; });
    if (isSunset) {
      this.cloudMat.color.setHex(0xffcca3);
      this.cloudMat.opacity = 0.82;
    } else if (themeId === 'night') {
      this.cloudMat.color.setHex(0x64748b);
      this.cloudMat.opacity = 0.16;
    } else {
      this.cloudMat.color.setHex(0xffffff);
      this.cloudMat.opacity = 0.85;
    }

    if (themeId === 'galaxy') {
      this.scene.fog = new THREE.FogExp2(0x060418, 0.005);
      this.scene.environmentIntensity = 0.34;
      this.hemiLight.color.setHex(0x818cf8);
      this.hemiLight.groundColor.setHex(0x1e1b4b);
      this.hemiLight.intensity = 0.72;
      this.sunLight.color.setHex(0xc4b5fd);
      this.sunLight.intensity = 0.82;
      this.sunLight.position.set(12, 22, 11);
      this.nightLights.forEach(l => l.intensity = 2.9);
      this.nightEmissives.forEach(e => e.mat.emissiveIntensity = e.night);
    } else if (themeId === 'night') {
      this.tableMat.color.setHex(0x111722);
      this.scene.fog = new THREE.FogExp2(0x0b1024, 0.011);
      this.scene.environmentIntensity = 0.25;
      this.hemiLight.color.setHex(0x3b4d8c);
      this.hemiLight.groundColor.setHex(0x111827);
      this.hemiLight.intensity = 0.55;
      this.sunLight.color.setHex(0x93c5fd);
      this.sunLight.intensity = 0.58;
      this.sunLight.position.set(12, 22, 11);
      this.nightLights.forEach(l => l.intensity = 2.6);
      this.nightEmissives.forEach(e => e.mat.emissiveIntensity = e.night);
    } else if (isSunset) {
      this.tableMat.color.setHex(0x3d2217);
      this.scene.fog = new THREE.FogExp2(0xe6986c, 0.006);
      this.scene.environmentIntensity = 0.52;
      this.hemiLight.color.setHex(0xffd29d);
      this.hemiLight.groundColor.setHex(0x6b3a2e);
      this.hemiLight.intensity = 0.85;
      this.sunLight.color.setHex(0xffa952);
      this.sunLight.intensity = 1.9;
      this.sunLight.position.set(-15, 13, -14);
      this.nightLights.forEach(l => l.intensity = 1.0);
      this.nightEmissives.forEach(e => e.mat.emissiveIntensity = (e.day + e.night) * 0.48);
    } else {
      this.tableMat.color.setHex(0x2c1d13);
      this.scene.fog = new THREE.FogExp2(0xd8e8f5, 0.0055);
      this.scene.environmentIntensity = 0.58;
      this.hemiLight.color.setHex(0xf5faff);
      this.hemiLight.groundColor.setHex(0x8b7153);
      this.hemiLight.intensity = 0.82;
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

    this.clouds.forEach((c) => {
      if (!c.mesh.visible) return;
      const a = c.ang + t * c.speed;
      c.mesh.position.x = Math.cos(a) * c.dist;
      c.mesh.position.z = Math.sin(a) * c.dist;
    });

    if (this.galaxyGroup.visible) {
      this.starPoints.rotation.y = t * 0.018;
      this.skyDome.rotation.y = t * 0.008;
      this.saturnMesh.rotation.y = t * 0.14;
    }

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
        ? Math.sin((u / 0.55) * Math.PI) * 2.6
        : u < 0.82
        ? Math.sin(((u - 0.55) / 0.27) * Math.PI) * 0.85
        : Math.sin(((u - 0.82) / 0.18) * Math.PI) * 0.22;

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
