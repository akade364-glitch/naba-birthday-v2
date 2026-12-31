import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { PRESETS } from './presets.js';
import {
  tilePBR,
  createMoonTextures,
  createFrostingBumpTexture,
  createMeadowTextures,
  createButterflyWingTexture,
  createStarSparkleTexture,
  createCakeSliceTexture,
  createEngravedPlaqueTexture,
  drawEngravedPlaque,
  createTulipPetalTexture,
  createFoliageClusterTexture,
  createSoftGlowTexture
} from './textures.js';
import {
  createSkyDomeMaterial,
  createCandleFlameMaterial,
  createMistMaterial,
  createPondWaterMaterial,
  createFireflyMaterial
} from './shaders.js';

export const CAT_ANCHOR_POINTS = {
  garden: new THREE.Vector3(0.48, 0.0, 7.6),
  pond: new THREE.Vector3(-1.85, 0.0, 8.55),
  entrance: new THREE.Vector3(-0.68, 0.24, 3.25),
  table: new THREE.Vector3(-0.92, 0.24, 1.85),
  tableSide: new THREE.Vector3(-0.92, 0.24, 1.85),
  cake: new THREE.Vector3(-0.62, 0.24, 0.85),
  starmap: new THREE.Vector3(1.95, 0.24, -2.35),
  lectern: new THREE.Vector3(1.95, 0.24, -2.35),
  terrace: new THREE.Vector3(0.62, 0.24, -7.25),
  sanctuary: new THREE.Vector3(-0.22, 0.04, -14.55)
};

export const SANCTUARY_CENTER = new THREE.Vector3(-0.3, 0.0, -14.2);

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normForMerge(g) {
  const out = g.index ? g.toNonIndexed() : g.clone();
  if (!out.getAttribute('normal')) out.computeVertexNormals();
  if (!out.getAttribute('uv')) {
    const count = out.getAttribute('position').count;
    out.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  for (const key of Object.keys(out.attributes)) {
    if (key !== 'position' && key !== 'normal' && key !== 'uv') out.deleteAttribute(key);
  }
  return out;
}

/**
 * Compute exact terrain elevation (meters). Flattened strictly to 0 around path,
 * pavilion/terrace deck, moonlit pond, and the Moonlit Tulip & Rose Sanctuary.
 */
export function getTerrainHeight(x, z) {
  const inDeck = Math.abs(x) < 5.8 && z > -9.6 && z < 4.7;
  const inPath = Math.abs(x) < 1.85 && z >= 4.0 && z <= 14.5;
  const dPond = Math.hypot(x - (-3.2), z - 8.9);
  const dSanctuary = Math.hypot(x - (-0.3), z - (-14.2));
  if (dPond < 1.78) {
    const edge = THREE.MathUtils.smoothstep(dPond, 1.25, 1.78);
    return -0.22 * (1 - edge);
  }
  if (inDeck || inPath || dPond < 2.25 || dSanctuary < 2.65) return 0.0;

  const distDeck = Math.max(
    0,
    Math.max(Math.abs(x) - 5.8, z < -9.6 ? -9.6 - z : z > 4.7 ? z - 4.7 : 0)
  );
  const distPath = (z >= 4.0 && z <= 14.5) ? Math.max(0, Math.abs(x) - 1.85) : 10;
  const distPond = Math.max(0, dPond - 2.25);
  const mask = Math.min(
    THREE.MathUtils.smoothstep(distDeck, 0, 2.8),
    THREE.MathUtils.smoothstep(distPath, 0, 1.8),
    THREE.MathUtils.smoothstep(distPond, 0, 1.5),
    THREE.MathUtils.smoothstep(dSanctuary, 2.65, 4.2)
  );

  const rolling =
    Math.sin(x * 0.14) * Math.cos(z * 0.11) * 0.42 +
    Math.sin(x * 0.07 - z * 0.09) * 0.55;
  const bowl = Math.pow(Math.min(1, Math.hypot(x, z) / 26), 2.0) * 1.4;
  return (rolling + bowl) * mask;
}

/**
 * Exact walkable surface Y for characters (pavilion deck, entrance stairs, or meadow terrain).
 */
export function getGroundY(x, z) {
  if (Math.abs(x) <= 4.8 && z >= -8.4 && z <= 4.4) return 0.24;
  if (Math.abs(x) <= 1.95 && z > 4.4 && z <= 5.05) {
    return 0.24 * (1 - (z - 4.4) / 0.65);
  }
  return getTerrainHeight(x, z);
}

function makeOpenPetalGeo(width, height, cupDepth, flare, tiltOut) {
  const g = new THREE.PlaneGeometry(width, height, 3, 4);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i) + height * 0.5;
    const u = x / (width * 0.5);
    const v = y / height;
    const bow = Math.cos(u * Math.PI * 0.5) * cupDepth * Math.sin(v * Math.PI);
    const tipFlare = v > 0.60 ? Math.pow((v - 0.60) / 0.40, 2.0) * flare : 0;
    pos.setY(i, y);
    pos.setZ(i, bow + tipFlare);
  }
  g.computeVertexNormals();
  g.rotateX(tiltOut);
  return g;
}

function buildTulipGeometries() {
  // Graceful curved stem
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.015, 0.20, 0.008),
    new THREE.Vector3(0.009, 0.40, -0.006),
    new THREE.Vector3(0, 0.57, 0)
  ]);
  const stemGeo = new THREE.TubeGeometry(stemCurve, 6, 0.011, 5, false);

  // Two broad strap-like botanical tulip leaves cupping upward
  const makeLeaf = (ang, tilt, hScale) => {
    const g = new THREE.PlaneGeometry(0.082, 0.46 * hScale, 2, 4);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i) + 0.23 * hScale;
      const v = y / (0.46 * hScale);
      const taper = Math.sin(Math.pow(Math.max(0, v), 0.72) * Math.PI);
      const trough = (1 - Math.abs(x) / 0.041) * -0.012;
      pos.setX(i, x * Math.max(0.08, taper));
      pos.setY(i, y);
      pos.setZ(i, trough + v * v * 0.075);
    }
    g.computeVertexNormals();
    g.rotateX(tilt);
    g.rotateY(ang);
    g.translate(0, 0.015, 0);
    return g;
  };
  const foliageMerged = BufferGeometryUtils.mergeGeometries([
    normForMerge(stemGeo),
    normForMerge(makeLeaf(0.45, 0.28, 0.94)),
    normForMerge(makeLeaf(Math.PI + 0.25, 0.34, 0.84))
  ], false);
  foliageMerged.computeVertexNormals();

  // 6-petal OPEN-CUP silk tulip (3 inner cupped + 3 outer gracefully flared open)
  const petals = [];
  for (let i = 0; i < 3; i++) {
    const inner = makeOpenPetalGeo(0.088, 0.168, 0.024, 0.018, 0.24);
    inner.translate(0, 0.56, 0.012);
    inner.rotateY((i / 3) * Math.PI * 2);
    petals.push(normForMerge(inner));

    const outer = makeOpenPetalGeo(0.098, 0.178, 0.028, 0.036, 0.44);
    outer.translate(0, 0.558, 0.016);
    outer.rotateY((i / 3) * Math.PI * 2 + Math.PI / 3);
    petals.push(normForMerge(outer));
  }
  const blossomMerged = BufferGeometryUtils.mergeGeometries(petals, false);
  blossomMerged.computeVertexNormals();

  // Tiny golden stamen & pistil core gleaming inside the open cup
  const stamenParts = [];
  const pistil = new THREE.ConeGeometry(0.008, 0.056, 5);
  pistil.translate(0, 0.60, 0);
  stamenParts.push(normForMerge(pistil));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.35;
    const anther = new THREE.SphereGeometry(0.0085, 5, 4);
    anther.scale(0.8, 1.5, 0.8);
    anther.translate(Math.cos(a) * 0.022, 0.625, Math.sin(a) * 0.022);
    stamenParts.push(normForMerge(anther));
  }
  const stamenMerged = BufferGeometryUtils.mergeGeometries(stamenParts, false);
  stamenMerged.computeVertexNormals();

  stemGeo.dispose();
  return { foliageGeo: foliageMerged, blossomGeo: blossomMerged, stamenGeo: stamenMerged };
}

function injectWindSway(material, timeUniform) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = timeUniform;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uWindTime;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float wH = clamp(position.y, 0.0, 0.8);
         float instPhase = 0.0;
         #ifdef USE_INSTANCING
           instPhase = instanceMatrix[3][0] * 0.42 + instanceMatrix[3][2] * 0.37;
         #endif
         float sway = sin(uWindTime * 1.15 + instPhase) * 0.045 + sin(uWindTime * 2.1 + instPhase * 1.7) * 0.015;
         transformed.x += sway * wH * wH;
         transformed.z += cos(uWindTime * 0.92 + instPhase * 1.3) * 0.025 * wH * wH;`
      );
  };
  material.customProgramCacheKey = () => 'tulip-wind-sway-v1';
}

export function buildWorld({ scene, pbr = null, initialPresetId = 'orangery' }) {
  const preset = PRESETS[initialPresetId];
  const windTime = { value: 0 };
  const rng = seededRand(20270101);
  const interactive = [];

  // Progressive PBR registry (materials render cleanly on Frame 0 and enrich when WebP maps arrive)
  const pbrBindings = [];
  function registerPBR(mat, setKey, rx, ry, includeRoughness = true) {
    pbrBindings.push({ mat, setKey, rx, ry, includeRoughness });
  }
  const frostingBump = createFrostingBumpTexture();
  const meadowTex = createMeadowTextures();
  const moonTex = createMoonTextures();
  const wingTex = createButterflyWingTexture();
  const tulipPetalTex = createTulipPetalTexture();
  const foliageTex = createFoliageClusterTexture();
  const glowTex = createSoftGlowTexture();
  const sparkleTex = createStarSparkleTexture();
  const cakeSliceTex = createCakeSliceTexture();
  const plaqueTex = createEngravedPlaqueTexture();

  /* -------------------------------------------------------------------
     1. SKY DOME, FOG, MOON & GLOBAL LIGHTING RIG
     ------------------------------------------------------------------- */
  scene.fog = new THREE.FogExp2(preset.fogColor, preset.fogDensity);
  const skyMat = createSkyDomeMaterial(preset);
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(78, 36, 24), skyMat);
  scene.add(skyDome);

  // Textured luminous 3D Moon + soft atmospheric corona sprite (fog-free so craters stay crisp)
  const moonGroup = new THREE.Group();
  moonGroup.position.set(11, 22, -46);
  const moonMat = new THREE.MeshStandardMaterial({
    map: moonTex.map,
    bumpMap: moonTex.bumpMap,
    bumpScale: 0.14,
    color: new THREE.Color(preset.moonCore),
    emissive: new THREE.Color(preset.moonCore),
    emissiveMap: moonTex.map,
    emissiveIntensity: 1.45,
    roughness: 0.92,
    fog: false
  });
  const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(3.4, 40, 32), moonMat);
  moonGroup.add(moonMesh);

  const moonHaloMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: new THREE.Color(preset.moonTint),
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false
  });
  const moonHalo = new THREE.Sprite(moonHaloMat);
  moonHalo.scale.set(11.5, 11.5, 1);
  moonGroup.add(moonHalo);
  scene.add(moonGroup);

  const hemiLight = new THREE.HemisphereLight(preset.hemiSky, preset.hemiGround, preset.hemiIntensity);
  scene.add(hemiLight);

  const moonLight = new THREE.DirectionalLight(preset.moonLightColor, preset.moonLightIntensity);
  moonLight.position.set(11, 22, -26);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  moonLight.shadow.camera.left = -12;
  moonLight.shadow.camera.right = 12;
  moonLight.shadow.camera.top = 14;
  moonLight.shadow.camera.bottom = -12;
  moonLight.shadow.camera.near = 2;
  moonLight.shadow.camera.far = 55;
  moonLight.shadow.normalBias = 0.03;
  moonLight.shadow.bias = -0.0002;
  scene.add(moonLight);

  // Smooth distant atmospheric rolling hills fading into horizon fog
  const ridgeGeo = new THREE.CylinderGeometry(52, 58, 7.5, 96, 3, true);
  const rPos = ridgeGeo.attributes.position;
  for (let i = 0; i < rPos.count; i++) {
    const y = rPos.getY(i);
    if (y > 0) {
      const ang = Math.atan2(rPos.getZ(i), rPos.getX(i));
      const peak = Math.sin(ang * 4.0) * 1.4 + Math.cos(ang * 7.0 + 1.2) * 0.9 + Math.sin(ang * 11.0) * 0.45;
      rPos.setY(i, y + peak);
    }
  }
  ridgeGeo.computeVertexNormals();
  const ridgeMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(preset.fogColor).lerp(new THREE.Color(preset.skyHorizon), 0.45),
    side: THREE.BackSide,
    fog: true
  });
  const ridges = new THREE.Mesh(ridgeGeo, ridgeMat);
  ridges.position.y = 0.6;
  scene.add(ridges);

  /* -------------------------------------------------------------------
     2. NOCTURNAL TERRAIN, POND, STEPPING STONES & LOW MIST
     ------------------------------------------------------------------- */
  const terrainGeo = new THREE.PlaneGeometry(110, 110, 96, 96);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  const tCols = new Float32Array(tPos.count * 3);
  const cGrassA = new THREE.Color(preset.groundColor);
  const cGrassB = new THREE.Color(preset.groundAlt);
  const cFog = new THREE.Color(preset.fogColor);
  const tmpC = new THREE.Color();
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const z = tPos.getZ(i);
    const h = getTerrainHeight(x, z);
    tPos.setY(i, h);
    const mixF = THREE.MathUtils.clamp((Math.sin(x * 0.45) * Math.cos(z * 0.45) + 1) * 0.5, 0, 1);
    const edgeFade = THREE.MathUtils.smoothstep(Math.hypot(x, z), 20, 52);
    tmpC.copy(cGrassA).lerp(cGrassB, mixF).lerp(cFog, edgeFade);
    tCols[i * 3] = tmpC.r;
    tCols[i * 3 + 1] = tmpC.g;
    tCols[i * 3 + 2] = tmpC.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(tCols, 3));
  terrainGeo.computeVertexNormals();
  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: meadowTex.map,
    bumpMap: meadowTex.bumpMap,
    bumpScale: 0.06,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: 0.25
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = true;
  scene.add(terrain);

  // Reflective Moonlit Pond (visible in Vista 1 center, deep carved basin beneath translucent water)
  const pondGroup = new THREE.Group();
  pondGroup.position.set(-3.2, 0.055, 8.9);

  // Dark velvet pond-bed disc beneath koi swimming plane
  const pondBed = new THREE.Mesh(
    new THREE.CircleGeometry(1.76, 36),
    new THREE.MeshStandardMaterial({ color: '#050810', roughness: 0.96 })
  );
  pondBed.rotation.x = -Math.PI / 2;
  pondBed.position.y = -0.21;
  pondGroup.add(pondBed);

  const pondMat = createPondWaterMaterial(preset);
  const pondMesh = new THREE.Mesh(new THREE.CircleGeometry(1.80, 48), pondMat);
  pondMesh.rotation.x = -Math.PI / 2;
  pondMesh.userData = { interact: 'pond' };
  pondGroup.add(pondMesh);
  interactive.push(pondMesh);

  // Natural carved rim stones around pond shoreline
  const rimStoneMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.pathStone),
    roughness: 0.85
  });
  registerPBR(rimStoneMat, 'stone', 1.4, 1.4, true);
  const rimGeo = new THREE.DodecahedronGeometry(0.155, 1);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const rad = 1.72 + Math.sin(i * 3.1) * 0.09;
    const st = new THREE.Mesh(rimGeo, rimStoneMat);
    st.scale.set(0.92 + rng() * 0.38, 0.22 + rng() * 0.14, 0.72 + rng() * 0.32);
    st.position.set(Math.cos(a) * rad, 0.005, Math.sin(a) * rad);
    st.rotation.y = a + rng() * 0.5;
    st.receiveShadow = true;
    pondGroup.add(st);
  }
  // Floating sculpted 2-tier open lotus blossoms (3 distinct tints & bloom halos!)
  const lotusOuterTints = ['#FBEAEF', '#FFF4E4', '#F2E4FA'];
  const lotusEmissives = ['#E49EB0', '#E8BD7C', '#C4A2DC'];
  const lotusCoreMat = new THREE.MeshStandardMaterial({
    color: '#F8D47C',
    emissive: '#F5BD58',
    emissiveIntensity: 0.68,
    roughness: 0.3
  });
  const padMat = new THREE.MeshStandardMaterial({ color: preset.stemColor, roughness: 0.62, side: THREE.DoubleSide });
  const lotusPetalGeo = makeOpenPetalGeo(0.080, 0.130, 0.022, 0.022, 0.92);
  const lotusInnerPetalGeo = makeOpenPetalGeo(0.062, 0.104, 0.020, 0.014, 0.48);
  const lotusGroups = [];
  const lotusOuterMats = [];
  const lotusHitGeo = new THREE.SphereGeometry(0.32, 10, 8);
  const lotusHitMat = new THREE.MeshBasicMaterial({ visible: false });

  [[-0.50, 0.36], [0.60, -0.40], [0.18, 0.72]].forEach(([lx, lz], idx) => {
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.21, 18, 0.24, Math.PI * 2 - 0.48), padMat);
    pad.rotation.x = -Math.PI / 2;
    pad.rotation.z = idx * 1.9 + 0.4;
    pad.position.set(lx, 0.016, lz);

    const outerMat = new THREE.MeshStandardMaterial({
      color: lotusOuterTints[idx],
      emissive: new THREE.Color(lotusEmissives[idx]),
      emissiveIntensity: 0.28,
      map: tulipPetalTex.map,
      alphaTest: 0.22,
      roughness: 0.42,
      side: THREE.DoubleSide
    });
    const innerMat = new THREE.MeshStandardMaterial({
      color: '#FFF9F4',
      emissive: new THREE.Color(lotusEmissives[idx]),
      emissiveIntensity: 0.32,
      map: tulipPetalTex.map,
      alphaTest: 0.22,
      roughness: 0.36,
      side: THREE.DoubleSide
    });
    lotusOuterMats.push(outerMat);

    const flower = new THREE.Group();
    flower.position.set(lx, 0.022, lz);
    for (let p = 0; p < 8; p++) {
      const a = (p / 8) * Math.PI * 2;
      const outer = new THREE.Mesh(lotusPetalGeo, outerMat);
      outer.position.set(Math.sin(a) * 0.018, 0.008, Math.cos(a) * 0.018);
      outer.rotation.y = a;
      flower.add(outer);

      const ia = a + Math.PI / 8;
      const inner = new THREE.Mesh(lotusInnerPetalGeo, innerMat);
      inner.position.set(Math.sin(ia) * 0.018, 0.012, Math.cos(ia) * 0.018);
      inner.rotation.y = ia;
      flower.add(inner);
    }
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), lotusCoreMat);
    core.scale.set(1.0, 0.65, 1.0);
    core.position.y = 0.036;
    flower.add(core);

    // Individual golden lotus halo sprite (brightens & blooms once opened!)
    const haloMat = new THREE.SpriteMaterial({
      map: sparkleTex,
      color: new THREE.Color(lotusEmissives[idx]),
      transparent: true,
      opacity: 0.20,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const halo = new THREE.Sprite(haloMat);
    halo.position.y = 0.14;
    halo.scale.set(0.32, 0.32, 1);
    flower.add(halo);

    const lotusHit = new THREE.Mesh(lotusHitGeo, lotusHitMat);
    lotusHit.position.set(lx, 0.14, lz);
    lotusHit.userData = { interact: 'lotus', idx };

    pondGroup.add(pad, flower, lotusHit);
    interactive.push(lotusHit);
    lotusGroups.push({
      group: flower,
      baseY: 0.022,
      phase: idx * 1.7,
      haloMat,
      halo,
      outerMat,
      opened: false,
      bloomScale: 1.0
    });
  });

  // 14 subtle floating ripple sparkle motes triggered on pond/lotus tap
  const pondMotes = [];
  const pondMoteMat = new THREE.SpriteMaterial({
    map: sparkleTex,
    color: '#FFEBC4',
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  for (let i = 0; i < 14; i++) {
    const sp = new THREE.Sprite(pondMoteMat.clone());
    sp.scale.set(0.11, 0.11, 1);
    pondGroup.add(sp);
    pondMotes.push({ sprite: sp, angle: (i / 14) * Math.PI * 2, originX: 0, originZ: 0, age: 99, speed: 0.42 + (i % 4) * 0.12 });
  }
  scene.add(pondGroup);

  // Flattened stepping-stone garden path seated naturally in grass + wide entrance stairs
  const pathGroup = new THREE.Group();
  const stoneSlabGeo = new THREE.CylinderGeometry(0.62, 0.66, 0.032, 14);
  stoneSlabGeo.scale(1.18, 1.0, 0.72);
  for (let i = 0; i < 7; i++) {
    const sMesh = new THREE.Mesh(stoneSlabGeo, rimStoneMat);
    sMesh.position.set((i % 2 === 0 ? -0.14 : 0.14), 0.012, 12.2 - i * 1.12);
    sMesh.rotation.y = (rng() - 0.5) * 0.24;
    sMesh.receiveShadow = true;
    pathGroup.add(sMesh);
  }

  // Two wide steps up to pavilion deck (y=0.24)
  const stepMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.pathStone),
    roughness: 0.78
  });
  registerPBR(stepMat, 'stone', 3.2, 2.0, true);
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.12, 0.56), stepMat);
  step1.position.set(0, 0.06, 4.72);
  step1.receiveShadow = true;
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.12, 0.42), stepMat);
  step2.position.set(0, 0.18, 4.35);
  step2.receiveShadow = true;
  pathGroup.add(step1, step2);

  // 6 warm low bollard path lanterns flanking the garden path
  const frameMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.pavilionFrame),
    metalness: 0.55,
    roughness: 0.42
  });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: '#FFF4DC',
    emissive: new THREE.Color(preset.candleColor),
    emissiveIntensity: 2.2,
    roughness: 0.2
  });
  [6.0, 8.6, 11.2].forEach((pz, i) => {
    [-1.48, 1.48].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.58, 8), frameMat);
      post.position.set(px, 0.29, pz);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.09, 6), frameMat);
      cap.position.set(px, 0.67, pz);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), bulbMat);
      bulb.position.set(px, 0.58, pz);
      pathGroup.add(post, cap, bulb);
    });
    // One warm subtle garden path light midway
    if (i === 1) {
      const pathLight = new THREE.PointLight(preset.candleColor, 3.2, 8.5, 1.6);
      pathLight.position.set(0, 0.9, pz);
      pathGroup.add(pathLight);
      pathGroup.userData.pathLight = pathLight;
    }
  });
  scene.add(pathGroup);

  // Low-lying silk drifting mist sheets
  const mistMat = createMistMaterial(preset);
  mistMat.uniforms.uOpacity.value = 0.05;
  const mistSheets = [];
  [[4.6, 0.28, 10.6, 15, 12], [-8.5, 0.34, 2.0, 14, 18], [8.5, 0.34, 2.0, 14, 18], [0, 0.24, -13.5, 34, 16]].forEach(([mx, my, mz, mw, mh]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(mw, mh), mistMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(mx, my, mz);
    scene.add(m);
    mistSheets.push(m);
  });

  /* -------------------------------------------------------------------
     3. 880 OPEN-CUP 6-PETAL TULIPS, 900 GRASS TUFTS & 20 NIGHT TREES
     ------------------------------------------------------------------- */
  const { foliageGeo, blossomGeo, stamenGeo } = buildTulipGeometries();
  const tulipFoliageMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.stemColor),
    roughness: 0.72,
    side: THREE.DoubleSide
  });
  const tulipBlossomMat = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    map: tulipPetalTex.map,
    bumpMap: tulipPetalTex.bumpMap,
    bumpScale: 0.012,
    alphaTest: 0.22,
    roughness: 0.42,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const stamenMat = new THREE.MeshStandardMaterial({
    color: '#F2C058',
    emissive: '#E69F30',
    emissiveIntensity: 0.35,
    roughness: 0.45
  });
  injectWindSway(tulipFoliageMat, windTime);
  injectWindSway(tulipBlossomMat, windTime);
  injectWindSway(stamenMat, windTime);

  const tulipCount = 880;
  const tulipFoliage = new THREE.InstancedMesh(foliageGeo, tulipFoliageMat, tulipCount);
  const tulipBlossoms = new THREE.InstancedMesh(blossomGeo, tulipBlossomMat, tulipCount);
  const tulipStamens = new THREE.InstancedMesh(stamenGeo, stamenMat, tulipCount);
  tulipFoliage.frustumCulled = false;
  tulipBlossoms.frustumCulled = false;
  tulipStamens.frustumCulled = false;
  tulipFoliage.receiveShadow = true;
  tulipBlossoms.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const tulipColorIdx = new Uint8Array(tulipCount);
  let placed = 0;
  let attempts = 0;
  while (placed < tulipCount && attempts < 18000) {
    attempts++;
    let x, z;
    const zone = placed % 10;
    if (zone < 5) {
      x = (rng() - 0.5) * 23;
      z = 4.6 + rng() * 10.9;
      if (Math.abs(x) > 11.5) continue;
    } else if (zone < 7) {
      x = (rng() < 0.5 ? -1 : 1) * (5.6 + rng() * 7.8);
      z = -8.2 + rng() * 13.5;
    } else {
      x = (rng() - 0.5) * 28;
      z = -8.8 - rng() * 9.2;
    }
    if (Math.abs(x) < 1.45 && z >= 3.8 && z <= 14.5) continue;
    if (Math.abs(x) < 5.75 && z > -8.9 && z < 4.7) continue;
    if (Math.hypot(x - (-3.2), z - 8.9) < 2.0) continue;
    if (Math.hypot(x - (-0.3), z - (-14.2)) < 2.25) continue;

    const y = getTerrainHeight(x, z) - 0.02;
    const sc = 0.85 + rng() * 0.45;
    dummy.position.set(x, y, z);
    dummy.rotation.set((rng() - 0.5) * 0.14, rng() * Math.PI * 2, (rng() - 0.5) * 0.14);
    dummy.scale.set(sc, sc * (0.88 + rng() * 0.28), sc);
    dummy.updateMatrix();
    tulipFoliage.setMatrixAt(placed, dummy.matrix);
    tulipBlossoms.setMatrixAt(placed, dummy.matrix);
    tulipStamens.setMatrixAt(placed, dummy.matrix);
    const cIdx = Math.floor(rng() * 5);
    tulipColorIdx[placed] = cIdx;
    tulipBlossoms.setColorAt(placed, new THREE.Color(preset.tulips[cIdx]));
    placed++;
  }
  tulipFoliage.count = placed;
  tulipBlossoms.count = placed;
  tulipStamens.count = placed;
  tulipFoliage.instanceMatrix.needsUpdate = true;
  tulipBlossoms.instanceMatrix.needsUpdate = true;
  tulipStamens.instanceMatrix.needsUpdate = true;
  tulipBlossoms.instanceColor.needsUpdate = true;
  scene.add(tulipFoliage, tulipBlossoms, tulipStamens);

  // 3-blade tapered curved swaying grass/fern tuft geometry (1 draw call for 900 tufts)
  const grassBlades = [];
  for (let b = 0; b < 3; b++) {
    const h = b === 1 ? 0.34 : 0.25 + b * 0.03;
    const blade = new THREE.PlaneGeometry(0.044, h, 1, 2);
    const bp = blade.attributes.position;
    for (let k = 0; k < bp.count; k++) {
      const py = bp.getY(k) + h * 0.5;
      const t = py / h;
      bp.setX(k, bp.getX(k) * (1.0 - t * 0.88));
      bp.setY(k, py);
      bp.setZ(k, t * t * 0.055);
    }
    blade.rotateZ((b - 1) * 0.22);
    blade.rotateY((b / 3) * Math.PI * 2 + 0.35);
    blade.computeVertexNormals();
    grassBlades.push(normForMerge(blade));
  }
  const grassGeo = BufferGeometryUtils.mergeGeometries(grassBlades, false);
  grassGeo.computeVertexNormals();
  const grassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.stemColor),
    roughness: 0.8,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  injectWindSway(grassMat, windTime);
  const grassCount = 900;
  const grassMesh = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
  grassMesh.frustumCulled = false;
  grassMesh.receiveShadow = true;
  let gPlaced = 0;
  let gAttempts = 0;
  while (gPlaced < grassCount && gAttempts < 18000) {
    gAttempts++;
    let x, z;
    const zone = gPlaced % 10;
    if (zone < 5) {
      x = (rng() - 0.5) * 24;
      z = 4.4 + rng() * 12.2;
    } else if (zone < 7) {
      x = (rng() < 0.5 ? -1 : 1) * (5.4 + rng() * 8.6);
      z = -8.6 + rng() * 14.0;
    } else {
      x = (rng() - 0.5) * 28;
      z = -8.8 - rng() * 9.8;
    }
    if (Math.abs(x) < 1.25 && z >= 4.0 && z <= 14.5) continue;
    if (Math.abs(x) < 5.55 && z > -8.6 && z < 4.55) continue;
    if (Math.hypot(x - (-3.2), z - 8.9) < 1.92) continue;
    if (Math.hypot(x - (-0.3), z - (-14.2)) < 2.25) continue;

    const y = getTerrainHeight(x, z) - 0.015;
    const sc = 0.72 + rng() * 0.88;
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, rng() * Math.PI * 2, 0);
    dummy.scale.set(sc, sc * (0.85 + rng() * 0.45), sc);
    dummy.updateMatrix();
    grassMesh.setMatrixAt(gPlaced, dummy.matrix);
    gPlaced++;
  }
  grassMesh.count = gPlaced;
  grassMesh.instanceMatrix.needsUpdate = true;
  scene.add(grassMesh);

  /* --- 3b. Moonlit Tulip & Rose Sanctuary (الجلسة) --- */
  const sanctuaryGroup = new THREE.Group();
  sanctuaryGroup.position.copy(SANCTUARY_CENTER);

  const blanketMat = new THREE.MeshStandardMaterial({
    color: '#F3E1DA',
    roughness: 0.90,
    metalness: 0.02
  });
  registerPBR(blanketMat, 'velvet', 2.4, 2.4, true);
  const blanketMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.62, 0.036, 32), blanketMat);
  blanketMesh.position.y = 0.018;
  blanketMesh.receiveShadow = true;
  sanctuaryGroup.add(blanketMesh);

  const blanketTrimMat = new THREE.MeshStandardMaterial({
    color: '#DFB66E',
    roughness: 0.42,
    metalness: 0.62
  });
  const blanketTrim = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.015, 8, 48), blanketTrimMat);
  blanketTrim.rotation.x = Math.PI / 2;
  blanketTrim.position.y = 0.032;
  sanctuaryGroup.add(blanketTrim);

  // Two plush velvet floor cushions (blush-rose & champagne-ivory)
  const cushionGeo = new THREE.SphereGeometry(0.32, 18, 12);
  cushionGeo.scale(1.18, 0.34, 1.04);
  const cRoseMat = new THREE.MeshStandardMaterial({ color: '#E8B2BD', roughness: 0.88 });
  const cCreamMat = new THREE.MeshStandardMaterial({ color: '#F4E4CC', roughness: 0.88 });
  const cushionA = new THREE.Mesh(cushionGeo, cRoseMat);
  cushionA.position.set(-0.68, 0.11, 0.55); // world (-0.98, 0.11, -13.65)
  cushionA.rotation.y = 0.25;
  cushionA.receiveShadow = true;
  const cushionB = new THREE.Mesh(cushionGeo, cCreamMat);
  cushionB.position.set(0.68, 0.11, 0.60);  // world (0.38, 0.11, -13.60)
  cushionB.rotation.y = -0.32;
  cushionB.receiveShadow = true;
  sanctuaryGroup.add(cushionA, cushionB);

  // Cozy low brass floor lantern on blanket edge (emissive only, zero extra PointLight)
  const sLantern = new THREE.Group();
  sLantern.position.set(1.15, 0.032, -0.55); // world (0.85, 0.03, -14.75)
  const sLanBrass = new THREE.MeshStandardMaterial({ color: '#C89B54', metalness: 0.78, roughness: 0.28 });
  const sLanBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.05, 8), sLanBrass);
  sLanBase.position.y = 0.025;
  const sLanGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.09, 0.24, 8),
    new THREE.MeshStandardMaterial({ color: '#FFF2CE', emissive: '#FFBE68', emissiveIntensity: 1.55, roughness: 0.25 })
  );
  sLanGlass.position.y = 0.17;
  const sLanCap = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.10, 8), sLanBrass);
  sLanCap.position.y = 0.34;
  sLantern.add(sLanBase, sLanGlass, sLanCap);
  sanctuaryGroup.add(sLantern);

  // Curving wooden rose-vine garden arch / bird perch framing the Moonlit Sanctuary
  const vineWoodMat = new THREE.MeshStandardMaterial({ color: '#5A3E2B', roughness: 0.90 });
  const archCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.45, 0.0, -2.62),
    new THREE.Vector3(-1.30, 0.95, -2.60),
    new THREE.Vector3(-0.58, 1.50, -2.58),
    new THREE.Vector3(0.05, 1.38, -2.60),
    new THREE.Vector3(0.28, 0.85, -2.62)
  ]);
  const archBar = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 20, 0.042, 8, false), vineWoodMat);
  const archPostL = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.048, 1.0, 7), vineWoodMat);
  archPostL.position.set(-1.45, 0.5, -2.62);
  const archPostR = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 0.92, 7), vineWoodMat);
  archPostR.position.set(0.28, 0.46, -2.62);
  // Horizontal Moon Bird perch bar seated at world (-0.88, 1.52, -16.80) -> local (-0.58, 1.50, -2.60)
  const perchTwig = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.56, 6), vineWoodMat);
  perchTwig.rotation.z = Math.PI / 2;
  perchTwig.position.set(-0.58, 1.50, -2.60);
  sanctuaryGroup.add(archBar, archPostL, archPostR, perchTwig);

  // Sculpted Layered Garden Rose geometry (cupped multi-petal spiral bloom!)
  const rosePetalParts = [];
  for (let p = 0; p < 8; p++) {
    const ring = p < 3 ? 0 : 1;
    const a = (p / (ring === 0 ? 3 : 5)) * Math.PI * 2 + ring * 0.55;
    const tilt = ring === 0 ? 0.36 : 0.78;
    const pg = makeOpenPetalGeo(ring === 0 ? 0.068 : 0.088, ring === 0 ? 0.072 : 0.092, 0.020, 0.012, tilt);
    pg.rotateY(a);
    pg.translate(Math.sin(a) * (ring === 0 ? 0.012 : 0.024), ring === 0 ? 0.016 : 0.008, Math.cos(a) * (ring === 0 ? 0.012 : 0.024));
    rosePetalParts.push(normForMerge(pg));
  }
  const roseHeadGeo = BufferGeometryUtils.mergeGeometries(rosePetalParts, false);
  roseHeadGeo.computeVertexNormals();
  const roseStemGeo = new THREE.CylinderGeometry(0.008, 0.011, 0.44, 5);
  roseStemGeo.translate(0, 0.22, 0);
  const roseLeafGeo = new THREE.PlaneGeometry(0.11, 0.14);
  roseLeafGeo.rotateX(-0.95);
  const roseLeafMat = new THREE.MeshStandardMaterial({ color: '#3F6349', roughness: 0.72, side: THREE.DoubleSide });
  const roseBloomMat = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    map: tulipPetalTex.map,
    alphaTest: 0.20,
    roughness: 0.44,
    side: THREE.DoubleSide
  });
  const roseColors = ['#F2A8B8', '#FCEFE3', '#DC7488', '#F6C8C4'];
  const roseCount = 36;
  const roseStems = new THREE.InstancedMesh(roseStemGeo, roseLeafMat, roseCount);
  const roseHeads = new THREE.InstancedMesh(roseHeadGeo, roseBloomMat, roseCount);
  const roseLeaves = new THREE.InstancedMesh(roseLeafGeo, roseLeafMat, roseCount * 2);

  for (let i = 0; i < roseCount; i++) {
    let rx, ry, rz, sc;
    if (i < 10) {
      const u = 0.08 + (i / 10) * 0.84;
      const pt = archCurve.getPoint(u);
      rx = pt.x + (rng() - 0.5) * 0.16;
      ry = pt.y + (rng() - 0.5) * 0.10;
      rz = pt.z + (rng() - 0.5) * 0.16;
      sc = 0.92 + rng() * 0.36;
      dummy.position.set(rx, ry, rz);
      dummy.rotation.set(0.3 + (rng() - 0.5) * 0.5, rng() * Math.PI * 2, (rng() - 0.5) * 0.4);
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      roseHeads.setMatrixAt(i, dummy.matrix);
      roseStems.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    } else {
      const ang = ((i - 10) / (roseCount - 10)) * Math.PI * 2 + (rng() - 0.5) * 0.2;
      const rad = 1.78 + rng() * 2.15;
      rx = Math.cos(ang) * rad;
      rz = Math.sin(ang) * rad;
      ry = 0.0;
      sc = 1.05 + rng() * 0.48;
      dummy.position.set(rx, ry, rz);
      dummy.rotation.set((rng() - 0.5) * 0.15, rng() * Math.PI * 2, (rng() - 0.5) * 0.15);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      roseStems.setMatrixAt(i, dummy.matrix);
      dummy.position.set(rx, ry + 0.44 * sc, rz);
      dummy.updateMatrix();
      roseHeads.setMatrixAt(i, dummy.matrix);
    }
    roseHeads.setColorAt(i, new THREE.Color(roseColors[i % roseColors.length]));
    for (let lf = 0; lf < 2; lf++) {
      dummy.position.set(rx + (lf === 0 ? 0.06 : -0.06), ry + (i < 10 ? 0.0 : 0.22 * sc), rz + (rng() - 0.5) * 0.08);
      dummy.rotation.set(0.2, rng() * Math.PI * 2, (lf === 0 ? 0.45 : -0.45));
      dummy.scale.setScalar(sc * 0.9);
      dummy.updateMatrix();
      roseLeaves.setMatrixAt(i * 2 + lf, dummy.matrix);
    }
  }
  roseStems.instanceMatrix.needsUpdate = true;
  roseHeads.instanceMatrix.needsUpdate = true;
  roseHeads.instanceColor.needsUpdate = true;
  roseLeaves.instanceMatrix.needsUpdate = true;
  sanctuaryGroup.add(roseStems, roseHeads, roseLeaves);

  // 65 dense open-cup tulips framing the Moonlit Sanctuary rim & sightline
  const sTulipCount = 65;
  const sTulipFol = new THREE.InstancedMesh(foliageGeo, tulipFoliageMat, sTulipCount);
  const sTulipBlo = new THREE.InstancedMesh(blossomGeo, tulipBlossomMat, sTulipCount);
  const sTulipSta = new THREE.InstancedMesh(stamenGeo, stamenMat, sTulipCount);
  for (let i = 0; i < sTulipCount; i++) {
    const ang = (i / sTulipCount) * Math.PI * 2 + (rng() - 0.5) * 0.14;
    const rad = 1.88 + rng() * 2.85;
    const tx = Math.cos(ang) * rad;
    const tz = Math.sin(ang) * rad;
    const sc = 0.95 + rng() * 0.46;
    dummy.position.set(tx, -0.02, tz);
    dummy.rotation.set((rng() - 0.5) * 0.14, rng() * Math.PI * 2, (rng() - 0.5) * 0.14);
    dummy.scale.set(sc, sc * (0.9 + rng() * 0.28), sc);
    dummy.updateMatrix();
    sTulipFol.setMatrixAt(i, dummy.matrix);
    sTulipBlo.setMatrixAt(i, dummy.matrix);
    sTulipSta.setMatrixAt(i, dummy.matrix);
    sTulipBlo.setColorAt(i, new THREE.Color(preset.tulips[i % preset.tulips.length]));
  }
  sTulipFol.instanceMatrix.needsUpdate = true;
  sTulipBlo.instanceMatrix.needsUpdate = true;
  sTulipSta.instanceMatrix.needsUpdate = true;
  sTulipBlo.instanceColor.needsUpdate = true;
  sanctuaryGroup.add(sTulipFol, sTulipBlo, sTulipSta);
  scene.add(sanctuaryGroup);

  // 20 Sculptural Nocturnal Garden Trees framing the perimeter (clear Moon & Sanctuary sightlines!)
  const trunkGeo = new THREE.CylinderGeometry(0.11, 0.24, 3.2, 7);
  trunkGeo.translate(0, 1.6, 0);
  const crownParts = [];
  for (let tier = 0; tier < 5; tier++) {
    const r = (1.65 - tier * 0.25);
    const y = 2.6 + tier * 0.92;
    for (let p = 0; p < 3; p++) {
      const plane = new THREE.PlaneGeometry(r * 1.9, r * 1.75);
      plane.rotateY((p / 3) * Math.PI + tier * 0.42);
      plane.rotateX((p - 1) * 0.22);
      plane.translate((rng() - 0.5) * 0.28, y, (rng() - 0.5) * 0.28);
      crownParts.push(normForMerge(plane));
    }
  }
  const treeCrownGeo = BufferGeometryUtils.mergeGeometries(crownParts, false);
  treeCrownGeo.computeVertexNormals();
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#241C18', roughness: 0.95 });
  const treeCrownMat = new THREE.MeshStandardMaterial({
    map: foliageTex,
    color: new THREE.Color(preset.stemColor).multiplyScalar(0.95),
    emissive: new THREE.Color('#14221C'),
    emissiveIntensity: 0.35,
    alphaTest: 0.35,
    roughness: 0.88,
    side: THREE.DoubleSide
  });
  const treeCount = 26;
  const trunkMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const crownMesh = new THREE.InstancedMesh(treeCrownGeo, treeCrownMat, treeCount);
  let tPlaced = 0;
  [[-6.8, -14.8, 1.05], [6.8, -14.8, 1.12], [-9.2, -17.5, 1.24], [9.2, -17.5, 1.18], [-8.8, -19.8, 1.05], [8.8, -19.8, 1.05]].forEach(([tx, tz, sc]) => {
    const ty = getTerrainHeight(tx, tz) - 0.08;
    dummy.position.set(tx, ty, tz);
    dummy.rotation.set(0, rng() * Math.PI * 2, 0);
    dummy.scale.set(sc, sc * 1.08, sc);
    dummy.updateMatrix();
    trunkMesh.setMatrixAt(tPlaced, dummy.matrix);
    crownMesh.setMatrixAt(tPlaced, dummy.matrix);
    tPlaced++;
  });
  let tAtt = 0;
  while (tPlaced < treeCount && tAtt < 600) {
    tAtt++;
    const ang = (tPlaced / treeCount) * Math.PI * 2 + (rng() - 0.5) * 0.26;
    const rad = 14.5 + rng() * 9.5;
    const tx = Math.cos(ang) * rad;
    const tz = Math.sin(ang) * rad;
    if (Math.abs(tx) < 11.5 && tz > -10.5 && tz < 16.0) continue;
    if (Math.abs(tx) < 6.5 && tz > 12.0) continue;
    if (Math.hypot(tx - (-0.3), tz - (-14.2)) < 6.4) continue;
    if (Math.abs(tx) < 5.5 && tz < -10.0 && tz > -26.0) continue;
    const ty = getTerrainHeight(tx, tz) - 0.08;
    const sc = 0.85 + rng() * 0.58;
    dummy.position.set(tx, ty, tz);
    dummy.rotation.set(0, rng() * Math.PI * 2, 0);
    dummy.scale.set(sc, sc * (0.9 + rng() * 0.35), sc);
    dummy.updateMatrix();
    trunkMesh.setMatrixAt(tPlaced, dummy.matrix);
    crownMesh.setMatrixAt(tPlaced, dummy.matrix);
    tPlaced++;
  }
  trunkMesh.count = tPlaced;
  crownMesh.count = tPlaced;
  trunkMesh.instanceMatrix.needsUpdate = true;
  crownMesh.instanceMatrix.needsUpdate = true;
  scene.add(trunkMesh, crownMesh);

  function createHeroTulipBouquet(count, colorHexArr) {
    const grp = new THREE.Group();
    for (let i = 0; i < count; i++) {
      const stemGrp = new THREE.Group();
      const s = new THREE.Mesh(foliageGeo, tulipFoliageMat);
      const bMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHexArr[i % colorHexArr.length]),
        map: tulipPetalTex.map,
        bumpMap: tulipPetalTex.bumpMap,
        bumpScale: 0.012,
        alphaTest: 0.22,
        roughness: 0.40,
        side: THREE.DoubleSide
      });
      const b = new THREE.Mesh(blossomGeo, bMat);
      const st = new THREE.Mesh(stamenGeo, stamenMat);
      stemGrp.add(s, b, st);
      const a = (i / Math.max(1, count)) * Math.PI * 2;
      const spread = count > 1 ? 0.038 : 0;
      stemGrp.position.set(Math.cos(a) * spread, 0, Math.sin(a) * spread);
      stemGrp.rotation.set(Math.sin(a) * 0.16, a, -Math.cos(a) * 0.18);
      stemGrp.scale.setScalar(0.88 + (i % 3) * 0.08);
      grp.add(stemGrp);
    }
    return grp;
  }

  /* -------------------------------------------------------------------
     4. GRAND ARCHED PAVILION & PANORAMIC SKY TERRACE
     ------------------------------------------------------------------- */
  const pavilionGroup = new THREE.Group();

  // Base stone plinth & floor (exact top surface y = 0.24)
  const deckGeo = new THREE.BoxGeometry(9.6, 0.24, 12.8);
  const floorMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.floorTint),
    roughness: 0.36,
    clearcoat: 0.22,
    clearcoatRoughness: 0.42
  });
  registerPBR(floorMat, 'walnut', 3.5, 4.5, true);
  const deckMesh = new THREE.Mesh(deckGeo, floorMat);
  deckMesh.position.set(0, 0.12, -2.0); // covers z = +4.4 to -8.4
  deckMesh.receiveShadow = true;
  pavilionGroup.add(deckMesh);

  const trimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.pavilionTrim),
    metalness: 0.78,
    roughness: 0.28
  });

  // Reflective non-transmission architectural glass panes (60fps mobile friendly!)
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.pavilionGlass),
    transparent: true,
    opacity: 0.16,
    roughness: 0.08,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  // Columns around pavilion (x = ±4.5, z = +4.0, +1.3, -1.3, -4.0)
  const colPositions = [
    [-4.5, 4.0], [4.5, 4.0], [-4.5, 1.3], [4.5, 1.3],
    [-4.5, -1.3], [4.5, -1.3], [-4.5, -4.0], [4.5, -4.0],
    [-1.7, 4.0], [1.7, 4.0], [-1.7, -4.0], [1.7, -4.0]
  ];
  colPositions.forEach(([cx, cz]) => {
    const isDoor = Math.abs(cx) < 2.0;
    const h = 4.0;
    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(isDoor ? 0.14 : 0.16, isDoor ? 0.17 : 0.20, h, 14),
      frameMat
    );
    col.position.set(cx, 0.24 + h / 2, cz);
    col.castShadow = true;
    col.receiveShadow = true;
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.46), trimMat);
    base.position.set(cx, 0.35, cz);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.18, 0.48), trimMat);
    cap.position.set(cx, 0.24 + h, cz);
    pavilionGroup.add(col, base, cap);
  });

  // Top beams connecting pavilion perimeter
  const beamSideGeo = new THREE.BoxGeometry(0.24, 0.26, 8.2);
  [-4.5, 4.5].forEach((bx) => {
    const b = new THREE.Mesh(beamSideGeo, frameMat);
    b.position.set(bx, 4.28, 0);
    pavilionGroup.add(b);
  });
  const beamEndGeo = new THREE.BoxGeometry(9.2, 0.26, 0.26);
  [4.0, -4.0].forEach((bz) => {
    const b = new THREE.Mesh(beamEndGeo, frameMat);
    b.position.set(0, 4.28, bz);
    pavilionGroup.add(b);
  });

  // Curved arched glass-ribbed vaulted ceiling (reveals moon & stars above!)
  const archCount = 5;
  for (let i = 0; i < archCount; i++) {
    const az = -4.0 + (i / (archCount - 1)) * 8.0;
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(4.5, 0.085, 8, 28, Math.PI),
      frameMat
    );
    rib.position.set(0, 4.28, az);
    rib.scale.set(1.0, 0.36, 1.0);
    pavilionGroup.add(rib);
  }
  const ridgeBeam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 8.2), trimMat);
  ridgeBeam.position.set(0, 4.28 + 4.5 * 0.36, 0);
  pavilionGroup.add(ridgeBeam);

  // Translucent arched glass side panels & roof shell
  const sideGlassGeo = new THREE.PlaneGeometry(7.9, 3.8);
  [-4.5, 4.5].forEach((gx) => {
    const gPane = new THREE.Mesh(sideGlassGeo, glassMat);
    gPane.rotation.y = Math.PI / 2;
    gPane.position.set(gx, 2.22, 0);
    pavilionGroup.add(gPane);
  });
  const roofGlassGeo = new THREE.CylinderGeometry(4.46, 4.46, 8.0, 24, 1, true, -Math.PI / 2, Math.PI);
  roofGlassGeo.rotateX(-Math.PI / 2);
  const roofGlass = new THREE.Mesh(roofGlassGeo, glassMat);
  roofGlass.scale.set(1.0, 0.358, 1.0);
  roofGlass.position.set(0, 4.28, 0);
  pavilionGroup.add(roofGlass);

  // Open welcoming arched double glass doors at entrance (z = +4.0)
  const doorPivots = [];
  [-1.62, 1.62].forEach((dx, idx) => {
    const pivot = new THREE.Group();
    pivot.position.set(dx, 0.24, 4.0);
    const dir = idx === 0 ? 1 : -1;
    // Open cutout illusion via glass inset
    const dGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 3.4), glassMat);
    dGlass.position.set(dir * 0.76, 1.88, 0.045);
    const dBar = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.06, 0.1), trimMat);
    dBar.position.set(dir * 0.76, 1.15, 0);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), trimMat);
    knob.position.set(dir * 1.38, 1.18, 0.08);
    pivot.add(dGlass, dBar, knob);
    // Thin vertical stiles instead of solid box so doors look transparent & framed
    const stileA = new THREE.Mesh(new THREE.BoxGeometry(0.10, 3.7, 0.08), frameMat);
    stileA.position.set(dir * 0.05, 1.85, 0);
    const stileB = new THREE.Mesh(new THREE.BoxGeometry(0.10, 3.7, 0.08), frameMat);
    stileB.position.set(dir * 1.47, 1.85, 0);
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.12, 0.08), frameMat);
    railTop.position.set(dir * 0.76, 3.64, 0);
    const railBot = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.24, 0.08), frameMat);
    railBot.position.set(dir * 0.76, 0.12, 0);
    pivot.add(stileA, stileB, railTop, railBot);
    // Open outward welcomingly ±64°!
    pivot.rotation.y = dir === 1 ? -1.12 : 1.12;
    pavilionGroup.add(pivot);
    doorPivots.push(pivot);
  });

  // Billowing fluted velvet curtains framing entrance & terrace arches
  const curtainMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.curtainColor),
    roughness: 0.85,
    sheen: 0.9,
    sheenRoughness: 0.55,
    sheenColor: new THREE.Color(preset.cakeFoil),
    side: THREE.DoubleSide
  });
  registerPBR(curtainMat, 'velvet', 1.5, 3.2, true);
  const curtainGeo = new THREE.PlaneGeometry(0.95, 3.9, 10, 14);
  const cPos = curtainGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const x = cPos.getX(i);
    const y = cPos.getY(i);
    cPos.setZ(i, Math.sin(x * 14.0) * 0.08 * (1 - y * 0.12));
  }
  curtainGeo.computeVertexNormals();
  const curtains = [];
  [[-2.25, 3.84], [2.25, 3.84], [-2.25, -3.84], [2.25, -3.84]].forEach(([cx, cz]) => {
    const c = new THREE.Mesh(curtainGeo, curtainMat);
    c.position.set(cx, 2.22, cz);
    c.castShadow = true;
    pavilionGroup.add(c);
    curtains.push(c);
  });

  // 4 Ornate hanging brass lanterns inside pavilion
  const hangingLanterns = [];
  const lanternGlassMat = new THREE.MeshStandardMaterial({
    color: '#FFF6DE',
    emissive: new THREE.Color(preset.lanternColor),
    emissiveIntensity: 1.9,
    roughness: 0.18
  });
  [[-3.3, 2.5], [3.3, 2.5], [-3.3, -2.5], [3.3, -2.5]].forEach(([lx, lz], i) => {
    const pivot = new THREE.Group();
    pivot.position.set(lx, 4.25, lz);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.95, 6), trimMat);
    rod.position.y = -0.475;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.34, 8), lanternGlassMat);
    body.position.y = -1.08;
    const topCap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.14, 8), trimMat);
    topCap.position.y = -0.88;
    const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.06, 0.08, 8), trimMat);
    botCap.position.y = -1.28;
    pivot.add(rod, body, topCap, botCap);
    pivot.userData.phase = i * 1.6;
    pavilionGroup.add(pivot);
    hangingLanterns.push(pivot);
  });

  // Two carved stone entrance plinths (top y = 0.68) for flanking Poly Haven ceramic vases
  [-2.25, 2.25].forEach((px) => {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.42), stepMat);
    plinth.position.set(px, 0.46, 4.35);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.46), trimMat);
    cap.position.set(px, 0.665, 4.35);
    pavilionGroup.add(plinth, cap);
  });

  // Terrace low carved balustrade (z = -8.1) & warm corner lantern posts
  const railBack = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.12, 0.28), stepMat);
  railBack.position.set(0, 1.05, -8.12);
  pavilionGroup.add(railBack);
  for (let bx = -4.2; bx <= 4.2; bx += 0.7) {
    const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.78, 8), stepMat);
    bal.position.set(bx, 0.63, -8.12);
    pavilionGroup.add(bal);
  }
  [-4.45, 4.45].forEach((px) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.15, 0.38), stepMat);
    post.position.set(px, 0.81, -8.12);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), lanternGlassMat);
    globe.position.set(px, 1.54, -8.12);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.12, 8), trimMat);
    cap.position.set(px, 1.72, -8.12);
    pavilionGroup.add(post, globe, cap);
  });
  scene.add(pavilionGroup);

  /* -------------------------------------------------------------------
     5. CELEBRATION DINING TABLE (ميز الطعام) & MACRO-CRAFTED PROPS
     ------------------------------------------------------------------- */
  const tableGroup = new THREE.Group();
  tableGroup.position.set(0, 0.24, 0);

  const tableMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.tableTint),
    roughness: 0.26,
    clearcoat: 0.42,
    clearcoatRoughness: 0.28
  });
  registerPBR(tableMat, 'walnut', 1.5, 0.9, true);

  // Tabletop top sits at exact local y = 0.78 -> world y = 1.02
  const topSlab = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.07, 1.52), tableMat);
  topSlab.position.y = 0.745;
  topSlab.castShadow = true;
  topSlab.receiveShadow = true;
  tableGroup.add(topSlab);

  const apron = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.10, 1.24), tableMat);
  apron.position.y = 0.66;
  tableGroup.add(apron);

  [[-1.12, -0.56], [1.12, -0.56], [-1.12, 0.56], [1.12, 0.56]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.048, 0.72, 12), tableMat);
    leg.position.set(lx, 0.36, lz);
    leg.castShadow = true;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.062, 0.06, 12), trimMat);
    foot.position.set(lx, 0.03, lz);
    tableGroup.add(leg, foot);
  });

  // Woven velvet-linen runner along table (local y = 0.784 -> world y = 1.024)
  const runnerMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.runnerColor),
    roughness: 0.88,
    sheen: 0.65
  });
  registerPBR(runnerMat, 'velvet', 1.2, 1.2, false);
  const runner = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.008, 0.72), runnerMat);
  runner.position.y = 0.784;
  runner.receiveShadow = true;
  tableGroup.add(runner);
  scene.add(tableGroup);

  const TABLE_Y = 1.028;

  /* --- A. 2-Tier Sculpted 3D Birthday Cake + 5 GLSL Candles --- */
  const cakeGroup = new THREE.Group();
  cakeGroup.position.set(0, TABLE_Y, -0.04);

  // Ornate porcelain & gold stand
  const standProfile = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(0.16, 0),
    new THREE.Vector2(0.14, 0.025),
    new THREE.Vector2(0.06, 0.06),
    new THREE.Vector2(0.055, 0.11),
    new THREE.Vector2(0.39, 0.135),
    new THREE.Vector2(0.42, 0.148),
    new THREE.Vector2(0.39, 0.155),
    new THREE.Vector2(0.001, 0.14)
  ];
  const standMat = new THREE.MeshPhysicalMaterial({
    color: '#F5F0E6',
    roughness: 0.16,
    clearcoat: 0.85
  });
  const stand = new THREE.Mesh(new THREE.LatheGeometry(standProfile, 36), standMat);
  stand.castShadow = true;
  stand.receiveShadow = true;
  cakeGroup.add(stand);

  const goldRingStand = new THREE.Mesh(new THREE.TorusGeometry(0.405, 0.008, 10, 48), trimMat);
  goldRingStand.rotation.x = Math.PI / 2;
  goldRingStand.position.y = 0.149;
  cakeGroup.add(goldRingStand);

  const tier1Mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.cakeTier1),
    bumpMap: frostingBump,
    bumpScale: 0.012,
    roughness: 0.56,
    sheen: 0.25
  });
  const tier2Mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.cakeTier2),
    bumpMap: frostingBump,
    bumpScale: 0.011,
    roughness: 0.52,
    sheen: 0.28
  });
  const accentMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.cakeAccent),
    roughness: 0.28,
    clearcoat: 0.55
  });

  const spongeWallMat = new THREE.MeshStandardMaterial({
    map: cakeSliceTex,
    roughness: 0.78,
    side: THREE.DoubleSide
  });

  const goldPipingMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.cakeFoil),
    metalness: 0.85,
    roughness: 0.24
  });
  const pearlGeo = new THREE.SphereGeometry(0.022, 10, 8);

  function addCutWall(parent, r, h, cy, theta) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(r, h), spongeWallMat);
    w.position.set(r * 0.5 * Math.sin(theta), cy, r * 0.5 * Math.cos(theta));
    w.rotation.y = theta - Math.PI / 2;
    parent.add(w);
  }

  // Intact cake group (visible until knife cuts)
  const cakeIntactGroup = new THREE.Group();
  const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.345, 0.24, 40), tier1Mat);
  tier1.position.y = 0.265;
  tier1.castShadow = true;
  tier1.receiveShadow = true;
  const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.235, 0.20, 36), tier2Mat);
  tier2.position.y = 0.485;
  tier2.castShadow = true;
  tier2.receiveShadow = true;
  cakeIntactGroup.add(tier1, tier2);

  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const p1 = new THREE.Mesh(pearlGeo, i % 4 === 0 ? goldPipingMat : tier2Mat);
    p1.position.set(Math.sin(a) * 0.335, 0.382, Math.cos(a) * 0.335);
    cakeIntactGroup.add(p1);
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const p2 = new THREE.Mesh(pearlGeo, i % 3 === 0 ? accentMat : tier2Mat);
    p2.scale.setScalar(0.82);
    p2.position.set(Math.sin(a) * 0.228, 0.582, Math.cos(a) * 0.228);
    cakeIntactGroup.add(p2);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), accentMat);
    berry.position.set(Math.sin(a) * 0.285, 0.402, Math.cos(a) * 0.285);
    cakeIntactGroup.add(berry);
  }
  cakeGroup.add(cakeIntactGroup);

  // Notched cake group (shown as soon as cutting begins — reveals sponge/berry cross-section!)
  const WEDGE_HALF = 0.35;
  const cakeCutGroup = new THREE.Group();
  cakeCutGroup.visible = false;
  const tier1Cut = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.345, 0.24, 36, 1, false, WEDGE_HALF, Math.PI * 2 - WEDGE_HALF * 2),
    tier1Mat
  );
  tier1Cut.position.y = 0.265;
  tier1Cut.castShadow = true;
  tier1Cut.receiveShadow = true;
  const tier2Cut = new THREE.Mesh(
    new THREE.CylinderGeometry(0.23, 0.235, 0.20, 32, 1, false, WEDGE_HALF, Math.PI * 2 - WEDGE_HALF * 2),
    tier2Mat
  );
  tier2Cut.position.y = 0.485;
  tier2Cut.castShadow = true;
  tier2Cut.receiveShadow = true;
  cakeCutGroup.add(tier1Cut, tier2Cut);
  addCutWall(cakeCutGroup, 0.342, 0.238, 0.265, WEDGE_HALF);
  addCutWall(cakeCutGroup, 0.342, 0.238, 0.265, -WEDGE_HALF);
  addCutWall(cakeCutGroup, 0.232, 0.198, 0.485, WEDGE_HALF);
  addCutWall(cakeCutGroup, 0.232, 0.198, 0.485, -WEDGE_HALF);

  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const normA = Math.atan2(Math.sin(a), Math.cos(a));
    if (Math.abs(normA) < WEDGE_HALF + 0.08) continue;
    const p1 = new THREE.Mesh(pearlGeo, i % 4 === 0 ? goldPipingMat : tier2Mat);
    p1.position.set(Math.sin(a) * 0.335, 0.382, Math.cos(a) * 0.335);
    cakeCutGroup.add(p1);
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const normA = Math.atan2(Math.sin(a), Math.cos(a));
    if (Math.abs(normA) < WEDGE_HALF + 0.12) continue;
    const p2 = new THREE.Mesh(pearlGeo, i % 3 === 0 ? accentMat : tier2Mat);
    p2.scale.setScalar(0.82);
    p2.position.set(Math.sin(a) * 0.228, 0.582, Math.cos(a) * 0.228);
    cakeCutGroup.add(p2);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const normA = Math.atan2(Math.sin(a), Math.cos(a));
    if (Math.abs(normA) < WEDGE_HALF + 0.12) continue;
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), accentMat);
    berry.position.set(Math.sin(a) * 0.285, 0.402, Math.cos(a) * 0.285);
    cakeCutGroup.add(berry);
  }
  cakeGroup.add(cakeCutGroup);

  // Matching 3D triangular cake slice that slides onto the porcelain dessert plate
  const sliceGroup = new THREE.Group();
  sliceGroup.visible = false;
  const sT1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.334, 0.339, 0.236, 12, 1, false, -WEDGE_HALF + 0.01, (WEDGE_HALF - 0.01) * 2),
    tier1Mat
  );
  sT1.position.y = 0.265;
  sT1.castShadow = true;
  const sT2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.224, 0.229, 0.196, 10, 1, false, -WEDGE_HALF + 0.01, (WEDGE_HALF - 0.01) * 2),
    tier2Mat
  );
  sT2.position.y = 0.485;
  sT2.castShadow = true;
  sliceGroup.add(sT1, sT2);
  addCutWall(sliceGroup, 0.335, 0.235, 0.265, WEDGE_HALF - 0.01);
  addCutWall(sliceGroup, 0.335, 0.235, 0.265, -(WEDGE_HALF - 0.01));
  addCutWall(sliceGroup, 0.225, 0.195, 0.485, WEDGE_HALF - 0.01);
  addCutWall(sliceGroup, 0.225, 0.195, 0.485, -(WEDGE_HALF - 0.01));
  const sBerry = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), accentMat);
  sBerry.position.set(0, 0.402, 0.28);
  sliceGroup.add(sBerry);
  cakeGroup.add(sliceGroup);

  // Porcelain & gold-rimmed dessert plate seated cleanly in front of cake stand
  const plateGroup = new THREE.Group();
  plateGroup.position.set(0, 0.004, 0.62);
  const plateGeo = new THREE.CylinderGeometry(0.198, 0.148, 0.022, 28);
  const plateMesh = new THREE.Mesh(plateGeo, standMat);
  plateMesh.position.y = 0.011;
  plateMesh.receiveShadow = true;
  plateMesh.castShadow = true;
  const plateRim = new THREE.Mesh(new THREE.TorusGeometry(0.196, 0.0045, 8, 32), goldPipingMat);
  plateRim.rotation.x = Math.PI / 2;
  plateRim.position.y = 0.021;
  plateGroup.add(plateMesh, plateRim);
  cakeGroup.add(plateGroup);

  // Animated rose-gold & silver cake knife
  const knifeGroup = new THREE.Group();
  knifeGroup.visible = false;
  const bladeMat = new THREE.MeshStandardMaterial({ color: '#F0ECE6', metalness: 0.92, roughness: 0.16 });
  const handleMat = new THREE.MeshStandardMaterial({ color: '#DDA29E', metalness: 0.62, roughness: 0.28 });
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.042, 0.24), bladeMat);
  blade.position.set(0, 0, -0.02);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.016, 0.14, 12), handleMat);
  handle.rotation.x = Math.PI / 2;
  handle.position.set(0, 0.006, 0.17);
  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 8), goldPipingMat);
  pommel.position.set(0, 0.006, 0.24);
  knifeGroup.add(blade, handle, pommel);
  cakeGroup.add(knifeGroup);

  // 5 Striped Wax Candles with animated GLSL flames & smoke particles
  const candleMats = [];
  const candleFlames = [];
  const smokeSprites = [];
  const candleWaxMat = new THREE.MeshStandardMaterial({
    color: '#FAF3E6',
    roughness: 0.44
  });
  const candleOffsets = [-0.12, -0.06, 0.0, 0.06, 0.12];
  candleOffsets.forEach((ox, idx) => {
    const oz = Math.abs(ox) * -0.22 - 0.04;
    const ch = idx === 2 ? 0.20 : 0.18;
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.015, ch, 12), candleWaxMat);
    candle.position.set(ox, 0.585 + ch / 2, oz);
    candle.castShadow = true;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.015, 0.003, 6, 16), goldPipingMat);
    band.rotation.x = Math.PI / 2;
    band.position.set(ox, 0.585 + ch * 0.55, oz);
    const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.02, 6), new THREE.MeshBasicMaterial({ color: '#1F1B1A' }));
    wick.position.set(ox, 0.585 + ch + 0.01, oz);

    const fMat = createCandleFlameMaterial();
    fMat.uniforms.uSeed.value = idx * 1.37;
    const fPlane1 = new THREE.Mesh(new THREE.PlaneGeometry(0.048, 0.088), fMat);
    fPlane1.position.set(ox, 0.585 + ch + 0.048, oz);
    const fPlane2 = fPlane1.clone();
    fPlane2.rotation.y = Math.PI / 2;

    const smokeMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: '#D8DEE8',
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    });
    const smoke = new THREE.Sprite(smokeMat);
    smoke.position.set(ox, 0.585 + ch + 0.04, oz);
    smoke.scale.set(0.06, 0.06, 1);

    cakeGroup.add(candle, band, wick, fPlane1, fPlane2, smoke);
    candleMats.push(fMat);
    candleFlames.push(fPlane1, fPlane2);
    smokeSprites.push({ sprite: smoke, baseY: 0.585 + ch + 0.04, baseX: ox, baseZ: oz, age: 99 });
  });

  // Dynamic flickering candle PointLight casting soft shadows across the dining table!
  const candleLight = new THREE.PointLight(preset.candleColor, preset.candleIntensity, 13.0, 1.5);
  candleLight.position.set(0, 0.96, 0.04);
  candleLight.castShadow = true;
  candleLight.shadow.mapSize.set(512, 512);
  candleLight.shadow.camera.near = 0.12;
  candleLight.shadow.camera.far = 4.6;
  candleLight.shadow.normalBias = 0.02;
  candleLight.shadow.bias = -0.002;
  cakeGroup.add(candleLight);

  // Invisible hit proxy covering entire cake for easy mobile tap
  const cakeHit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.92, 16),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  cakeHit.position.y = 0.46;
  cakeHit.userData = { interact: 'cake' };
  cakeGroup.add(cakeHit);
  interactive.push(cakeHit);
  scene.add(cakeGroup);

  /* --- B. Interactive Velvet Wax-Sealed Envelope --- */
  const envGroup = new THREE.Group();
  envGroup.position.set(-0.68, TABLE_Y + 0.015, 0.34);
  envGroup.rotation.y = 0.28;
  const envMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.envelopeColor),
    roughness: 0.85,
    sheen: 0.95,
    sheenRoughness: 0.5
  });
  registerPBR(envMat, 'velvet', 1.2, 1.2, true);
  const envBody = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.026, 0.25), envMat);
  envBody.castShadow = true;
  envBody.receiveShadow = true;
  envGroup.add(envBody);
  const envHit = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.14, 0.36),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  envHit.position.y = 0.04;
  envHit.userData = { interact: 'envelope' };
  envGroup.add(envHit);
  interactive.push(envHit);

  // Cotton vellum card sliding out
  const cardMat = new THREE.MeshStandardMaterial({
    color: '#FBF6EE',
    emissive: '#EEDCC0',
    emissiveIntensity: 0.12,
    roughness: 0.78
  });
  const vellumCard = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.008, 0.21), cardMat);
  vellumCard.position.set(0, 0.016, 0);
  envGroup.add(vellumCard);

  // Hinged triangular flap + wax seal
  const flapPivot = new THREE.Group();
  flapPivot.position.set(0, 0.016, -0.125);
  const flapShape = new THREE.Shape();
  flapShape.moveTo(-0.19, 0);
  flapShape.lineTo(0.19, 0);
  flapShape.lineTo(0, -0.145);
  flapShape.closePath();
  const flapGeo = new THREE.ExtrudeGeometry(flapShape, { depth: 0.006, bevelEnabled: false });
  flapGeo.rotateX(-Math.PI / 2);
  const flapMesh = new THREE.Mesh(flapGeo, envMat);
  const sealMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.waxSeal),
    metalness: 0.75,
    roughness: 0.28
  });
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.014, 18), sealMat);
  seal.position.set(0, 0.009, 0.135);
  flapPivot.add(flapMesh, seal);
  envGroup.add(flapPivot);
  scene.add(envGroup);

  /* --- C. Interactive Crystal Firefly Wish Jar --- */
  const jarGroup = new THREE.Group();
  jarGroup.position.set(0.66, TABLE_Y, 0.32);
  const jarProfile = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(0.12, 0),
    new THREE.Vector2(0.14, 0.03),
    new THREE.Vector2(0.14, 0.23),
    new THREE.Vector2(0.095, 0.29),
    new THREE.Vector2(0.095, 0.34),
    new THREE.Vector2(0.11, 0.355),
    new THREE.Vector2(0.09, 0.355)
  ];
  const jarGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#E6E2DC',
    transparent: true,
    opacity: 0.22,
    roughness: 0.14,
    metalness: 0.06,
    clearcoat: 0.65,
    clearcoatRoughness: 0.05,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const jarMesh = new THREE.Mesh(new THREE.LatheGeometry(jarProfile, 24), jarGlassMat);
  const corkMat = new THREE.MeshStandardMaterial({ color: '#9E734E', roughness: 0.92 });
  const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.078, 0.068, 16), corkMat);
  cork.position.y = 0.365;
  const jarLight = new THREE.PointLight(preset.fireflyColor, 0.14, 1.8, 2.0);
  jarLight.position.y = 0.26;

  // 18 orbiting glowing fireflies inside/escaping jar
  const jarFlies = [];
  const jFlyGeo = new THREE.SphereGeometry(0.0085, 6, 6);
  const jFlyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.fireflyColor),
    emissive: new THREE.Color(preset.fireflyColor),
    emissiveIntensity: 2.2,
    roughness: 0.2
  });
  for (let i = 0; i < 18; i++) {
    const f = new THREE.Mesh(jFlyGeo, jFlyMat);
    f.userData = {
      angle: rng() * Math.PI * 2,
      rad: 0.03 + rng() * 0.075,
      baseY: 0.05 + rng() * 0.20,
      speed: 1.4 + rng() * 1.8,
      burstPhase: rng()
    };
    jarGroup.add(f);
    jarFlies.push(f);
  }
  const jarHit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.145, 0.44, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  jarHit.position.y = 0.21;
  jarHit.userData = { interact: 'jar' };
  jarGroup.add(jarMesh, cork, jarLight, jarHit);
  interactive.push(jarHit);
  scene.add(jarGroup);

  /* --- D. Interactive Velvet Gift Box & 5 Blooming Multi-Hue Tulips --- */
  const giftGroup = new THREE.Group();
  giftGroup.position.set(1.02, TABLE_Y, -0.24);
  giftGroup.rotation.y = -0.34;
  const giftMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.giftColor),
    roughness: 0.82,
    sheen: 0.88
  });
  registerPBR(giftMat, 'velvet', 1.2, 1.2, false);
  const ribbonMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.giftRibbon),
    roughness: 0.26,
    clearcoat: 0.55,
    sheen: 0.4
  });
  const boxBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.32), giftMat);
  boxBase.position.y = 0.12;
  boxBase.castShadow = true;
  boxBase.receiveShadow = true;
  const rib1 = new THREE.Mesh(new THREE.BoxGeometry(0.326, 0.244, 0.048), ribbonMat);
  rib1.position.y = 0.12;
  const rib2 = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.244, 0.326), ribbonMat);
  rib2.position.y = 0.12;
  giftGroup.add(boxBase, rib1, rib2);

  const giftLidPivot = new THREE.Group();
  giftLidPivot.position.set(0, 0.24, -0.16);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.345, 0.055, 0.345), giftMat);
  lid.position.set(0, 0.028, 0.16);
  lid.castShadow = true;
  const lidRib1 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.056, 0.05), ribbonMat);
  lidRib1.position.set(0, 0.031, 0.16);
  const lidRib2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.056, 0.35), ribbonMat);
  lidRib2.position.set(0, 0.031, 0.16);
  // Engraved gold-bordered inner lid keepsake plaque (upright & un-mirrored when open!)
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: plaqueTex,
    roughness: 0.62,
    metalness: 0.08,
    emissiveIntensity: 0.0,
    side: THREE.DoubleSide
  });
  const plaqueMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.09), plaqueMat);
  plaqueMesh.position.set(0, -0.008, 0.255);
  plaqueMesh.rotation.x = Math.PI / 2;

  // Sculpted double bow on lid
  const bowL = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.016, 8, 18), ribbonMat);
  bowL.position.set(-0.052, 0.088, 0.16);
  bowL.rotation.set(0.3, 0.2, 0.55);
  const bowR = bowL.clone();
  bowR.position.x = 0.052;
  bowR.rotation.z = -0.55;
  giftLidPivot.add(lid, lidRib1, lidRib2, plaqueMesh, bowL, bowR);
  giftGroup.add(giftLidPivot);

  // Soft velvet inner collar rim inside keepsake box
  const innerRim = new THREE.Mesh(
    new THREE.BoxGeometry(0.295, 0.018, 0.295),
    new THREE.MeshStandardMaterial({ color: '#F6E8DE', roughness: 0.88 })
  );
  innerRim.position.y = 0.232;
  giftGroup.add(innerRim);

  // Gift #1: Moonlit Crystal Music Box (ALWAYS visible & tucked at 0.001 so all shaders compile at Frame 0!)
  const musicBoxGroup = new THREE.Group();
  musicBoxGroup.position.set(0, 0.08, 0);
  musicBoxGroup.scale.setScalar(0.001);
  musicBoxGroup.visible = true;

  const mbPorcelainMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#FAF3E6'),
    roughness: 0.22,
    metalness: 0.12
  });
  const mbGoldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.cakeFoil),
    metalness: 0.88,
    roughness: 0.20,
    emissive: new THREE.Color(preset.cakeFoil),
    emissiveIntensity: 0.22
  });
  const mbBase = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.128, 0.082, 32), mbPorcelainMat);
  mbBase.position.y = 0.041;
  mbBase.castShadow = true;
  const mbTrimBot = new THREE.Mesh(new THREE.TorusGeometry(0.126, 0.008, 8, 32), mbGoldMat);
  mbTrimBot.rotation.x = Math.PI / 2;
  mbTrimBot.position.y = 0.008;
  const mbTrimMid = new THREE.Mesh(new THREE.TorusGeometry(0.120, 0.0045, 6, 32), mbGoldMat);
  mbTrimMid.rotation.x = Math.PI / 2;
  mbTrimMid.position.y = 0.042;
  const mbTrimTop = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.007, 8, 32), mbGoldMat);
  mbTrimTop.rotation.x = Math.PI / 2;
  mbTrimTop.position.y = 0.082;

  // Rotating golden wind-up key on side of base
  const mbKeyPivot = new THREE.Group();
  mbKeyPivot.position.set(0.128, 0.042, 0);
  const mbKeyStem = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.046, 8), mbGoldMat);
  mbKeyStem.rotation.z = Math.PI / 2;
  mbKeyStem.position.x = 0.023;
  const mbKeyBowA = new THREE.Mesh(new THREE.TorusGeometry(0.015, 0.004, 6, 16), mbGoldMat);
  mbKeyBowA.position.set(0.048, 0.012, 0);
  const mbKeyBowB = mbKeyBowA.clone();
  mbKeyBowB.position.y = -0.012;
  mbKeyPivot.add(mbKeyStem, mbKeyBowA, mbKeyBowB);

  // Rotating inner celestial turntable
  const mbSpinner = new THREE.Group();
  mbSpinner.position.y = 0.086;

  const mbTulipMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E0849A'),
    emissive: new THREE.Color('#C9647E'),
    emissiveIntensity: 0.28,
    map: tulipPetalTex.map,
    alphaTest: 0.22,
    roughness: 0.36,
    side: THREE.DoubleSide
  });
  const mbTulipStem = new THREE.Mesh(foliageGeo, tulipFoliageMat);
  const mbTulipHead = new THREE.Mesh(blossomGeo, mbTulipMat);
  const mbTulipStamen = new THREE.Mesh(stamenGeo, stamenMat);
  const mbMiniTulip = new THREE.Group();
  mbMiniTulip.add(mbTulipStem, mbTulipHead, mbTulipStamen);
  mbMiniTulip.scale.setScalar(0.21);
  mbMiniTulip.position.set(0, 0.0, 0);
  mbSpinner.add(mbMiniTulip);

  // Graceful vertical waxing crescent cradling the miniature blush tulip
  const mbCrescent = new THREE.Mesh(
    new THREE.TorusGeometry(0.056, 0.0068, 8, 28, Math.PI * 1.18),
    mbGoldMat
  );
  mbCrescent.position.set(0.008, 0.118, -0.012);
  mbCrescent.rotation.z = -2.02;
  mbSpinner.add(mbCrescent);

  // 12 orbiting golden stardust spheres inside dome
  const mbStarGeo = new THREE.SphereGeometry(0.0052, 6, 6);
  const mbStarMat = new THREE.MeshBasicMaterial({ color: '#FFF0C2' });
  const mbStars = [];
  for (let i = 0; i < 12; i++) {
    const s = new THREE.Mesh(mbStarGeo, mbStarMat);
    mbSpinner.add(s);
    mbStars.push({ mesh: s, ang: (i / 12) * Math.PI * 2, rad: 0.052 + (i % 3) * 0.015, y: 0.04 + (i % 5) * 0.028 });
  }

  // 6 rising golden musical-note sparkle sprites drifting gently above the dome
  const mbNotes = [];
  for (let i = 0; i < 6; i++) {
    const mat = new THREE.SpriteMaterial({
      map: sparkleTex,
      color: i % 2 === 0 ? '#FFE9B5' : '#F8C4D4',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(0.048, 0.048, 1);
    musicBoxGroup.add(sp);
    mbNotes.push({ sprite: sp, mat, phase: i / 6, ang: (i / 6) * Math.PI * 2 });
  }

  // Crystal glass bell dome
  const mbDomeMat = new THREE.MeshPhysicalMaterial({
    color: '#FFF9F0',
    transparent: true,
    opacity: 0.24,
    roughness: 0.06,
    metalness: 0.04,
    clearcoat: 0.8,
    clearcoatRoughness: 0.05,
    depthWrite: false
  });
  const mbDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.106, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.56),
    mbDomeMat
  );
  mbDome.position.y = 0.080;
  mbDome.scale.set(1, 1.62, 1);

  // Mount mbLight directly on always-visible giftGroup so NUM_POINT_LIGHTS never changes on open!
  const mbLight = new THREE.PointLight(preset.cakeFoil, 0.0, 1.8, 2.0);
  mbLight.position.set(0, 0.44, 0);

  musicBoxGroup.add(mbBase, mbTrimBot, mbTrimMid, mbTrimTop, mbKeyPivot, mbSpinner, mbDome);
  giftGroup.add(musicBoxGroup, mbLight);
  const giftHit = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.56, 0.64),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  giftHit.position.y = 0.20;
  giftHit.userData = { interact: 'gift' };
  giftGroup.add(giftHit);
  interactive.push(giftHit);
  scene.add(giftGroup);

  /* --- E. Crystal Vase slot (filled by Poly Haven antique_ceramic_vase_01 in decor.js) --- */
  const vaseTulipMats = [];

  /* -------------------------------------------------------------------
     6. 6 SPRING-PHYSICS SATIN 3D BALLOONS
     ------------------------------------------------------------------- */
  const balloonProfile = [
    new THREE.Vector2(0.001, -0.26),
    new THREE.Vector2(0.025, -0.23),
    new THREE.Vector2(0.10, -0.15),
    new THREE.Vector2(0.21, -0.02),
    new THREE.Vector2(0.24, 0.10),
    new THREE.Vector2(0.20, 0.21),
    new THREE.Vector2(0.10, 0.28),
    new THREE.Vector2(0.001, 0.30)
  ];
  const balloonGeo = new THREE.LatheGeometry(balloonProfile, 24);
  const balloons = [];
  const balloonAnchors = [
    [-2.45, -0.95, 2.28], [2.45, -0.95, 2.38],
    [-2.65, 1.25, 2.20], [2.65, 1.25, 2.32],
    [-2.20, -3.10, 2.48], [3.85, -0.45, 2.44]
  ];
  balloonAnchors.forEach(([bx, bz, targetH], i) => {
    const bMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(preset.balloons[i]),
      roughness: 0.20,
      metalness: 0.08,
      clearcoat: 0.78,
      clearcoatRoughness: 0.16,
      sheen: 0.45
    });
    const bMesh = new THREE.Mesh(balloonGeo, bMat);
    bMesh.castShadow = false;
    bMesh.userData = { interact: 'balloon', idx: i };
    const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.07, 12), trimMat);
    weight.position.set(bx, 0.275, bz);
    const stringLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]),
      new THREE.LineBasicMaterial({ color: '#EAE0D2', transparent: true, opacity: 0.65 })
    );
    scene.add(weight, stringLine, bMesh);
    interactive.push(bMesh);
    balloons.push({
      mesh: bMesh, mat: bMat, line: stringLine,
      anchor: new THREE.Vector3(bx, 0.31, bz),
      restY: targetH,
      pos: new THREE.Vector3(bx, targetH, bz),
      vel: new THREE.Vector3(),
      phase: i * 1.13
    });
  });

  /* -------------------------------------------------------------------
     7. 22 ARTICULATED LUMINOUS TAPPABLE 3D BUTTERFLIES
     ------------------------------------------------------------------- */
  const butterflies = [];
  const wingGeo = new THREE.PlaneGeometry(0.19, 0.20, 3, 2);
  wingGeo.translate(0.095, 0, 0);
  // Subtle organic wing camber
  const wPos = wingGeo.attributes.position;
  for (let i = 0; i < wPos.count; i++) {
    wPos.setZ(i, Math.sin(wPos.getX(i) * 13) * 0.018);
  }
  wingGeo.computeVertexNormals();
  const bfPalette = ['#F9DCE2', '#F7E0B8', '#E9D6F4', '#FFF2E6'];
  const bfMats = bfPalette.map((hex) => new THREE.MeshStandardMaterial({
    map: wingTex,
    color: new THREE.Color(hex),
    emissive: new THREE.Color(hex),
    emissiveIntensity: 0.44,
    transparent: true,
    alphaTest: 0.04,
    side: THREE.DoubleSide,
    roughness: 0.36
  }));
  const bfMat = bfMats[0];
  const antGeo = new THREE.CylinderGeometry(0.0014, 0.0008, 0.056, 4);
  const antTipGeo = new THREE.SphereGeometry(0.0032, 6, 6);
  const antMat = new THREE.MeshBasicMaterial({ color: '#F5DFC0' });
  const bfHitGeo = new THREE.SphereGeometry(0.24, 6, 6);
  const bfHitMat = new THREE.MeshBasicMaterial({ visible: false });

  // Reusable sparkle burst sprites triggered when Naba taps a butterfly
  const bfSparkles = [];
  for (let s = 0; s < 12; s++) {
    const mat = new THREE.SpriteMaterial({
      map: sparkleTex,
      color: s % 2 === 0 ? '#FFE8B0' : '#F9C4D4',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(0.14, 0.14, 1);
    scene.add(sp);
    bfSparkles.push({ sprite: sp, mat, age: 99, ox: 0, oy: 0, oz: 0, ang: (s / 12) * Math.PI * 2 });
  }

  for (let i = 0; i < 22; i++) {
    const g = new THREE.Group();
    const mat = bfMats[i % bfMats.length];
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.0075, 0.058, 4, 6), frameMat);
    body.rotation.x = Math.PI / 2;

    [-1, 1].forEach((side) => {
      const ant = new THREE.Mesh(antGeo, antMat);
      ant.position.set(side * 0.012, 0.014, 0.046);
      ant.rotation.set(0.95, 0, -side * 0.35);
      const tip = new THREE.Mesh(antTipGeo, antMat);
      tip.position.set(side * 0.022, 0.030, 0.068);
      g.add(ant, tip);
    });

    const wR = new THREE.Mesh(wingGeo, mat);
    const wL = new THREE.Mesh(wingGeo, mat);
    wL.scale.x = -1;
    wR.rotation.x = Math.PI / 2;
    wL.rotation.x = Math.PI / 2;

    const hit = new THREE.Mesh(bfHitGeo, bfHitMat);
    hit.userData = { interact: 'butterfly', idx: i };
    interactive.push(hit);

    g.add(body, wR, wL, hit);

    let cx, cy, cz;
    if (i < 5) {
      // Garden & Pond foreground
      cx = (rng() - 0.5) * 6.8;
      cy = 0.85 + rng() * 1.65;
      cz = 6.2 + rng() * 4.8;
    } else if (i < 10) {
      // Pavilion & Table
      cx = (rng() - 0.5) * 4.6;
      cy = 1.50 + rng() * 1.35;
      cz = -2.2 + rng() * 4.8;
    } else if (i < 16) {
      // Moonlit Tulip & Rose Sanctuary (dancing directly around Naba!)
      cx = -2.2 + rng() * 4.4;
      cy = 0.85 + rng() * 1.45;
      cz = -13.0 - rng() * 4.5;
    } else {
      // Terrace & Moon sky
      cx = (rng() - 0.5) * 7.8;
      cy = 1.2 + rng() * 2.1;
      cz = -5.2 - rng() * 4.8;
    }
    g.position.set(cx, cy, cz);
    const sc = 0.90 + rng() * 0.52;
    g.scale.setScalar(sc);
    scene.add(g);
    butterflies.push({
      group: g, wL, wR,
      home: new THREE.Vector3(cx, cy, cz),
      phase: rng() * Math.PI * 2,
      speed: 0.50 + rng() * 0.50,
      flapHz: 7.0 + rng() * 3.0,
      radius: 0.85 + rng() * 1.25,
      flutterTimer: 0,
      finaleSlot: i
    });
  }

  /* -------------------------------------------------------------------
     8. AMBIENT & USER-LAUNCHED 3D SKY LANTERNS
     ------------------------------------------------------------------- */
  const lanternGeo = new THREE.CylinderGeometry(0.20, 0.14, 0.42, 10, 1, true);
  const skyLanternMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.lanternColor),
    emissive: new THREE.Color(preset.lanternColor),
    emissiveIntensity: 1.15,
    roughness: 0.7,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide
  });
  const lanternRimMat = new THREE.MeshStandardMaterial({ color: '#4A3122', roughness: 0.8 });
  const ambientLanternHaloMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: new THREE.Color(preset.lanternColor),
    transparent: true,
    opacity: 0.18,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const userLanternHaloMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: new THREE.Color(preset.lanternColor),
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const lanterns = [];

  function spawnSkyLantern(x, y, z, isAmbient = false) {
    const g = new THREE.Group();
    const shell = new THREE.Mesh(lanternGeo, skyLanternMat);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.012, 6, 12), lanternRimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.20;
    const halo = new THREE.Sprite(isAmbient ? ambientLanternHaloMat : userLanternHaloMat);
    halo.scale.set(isAmbient ? 0.72 : 0.92, isAmbient ? 0.72 : 0.92, 1);
    g.add(shell, rim, halo);
    g.position.set(x, y, z);
    const sc = isAmbient ? 0.75 + rng() * 0.55 : 0.95 + rng() * 0.3;
    g.scale.setScalar(sc);
    scene.add(g);
    lanterns.push({
      group: g, halo, isAmbient,
      vx: (rng() - 0.5) * 0.22,
      vy: isAmbient ? 0.25 + rng() * 0.28 : 0.68 + rng() * 0.32,
      vz: isAmbient ? (rng() - 0.5) * 0.14 : -0.28 - rng() * 0.2,
      phase: rng() * Math.PI * 2,
      baseY: y
    });
    if (!isAmbient && lanterns.length > 44) {
      const idx = lanterns.findIndex((l) => !l.isAmbient);
      if (idx !== -1) {
        scene.remove(lanterns[idx].group);
        lanterns.splice(idx, 1);
      }
    }
  }

  for (let i = 0; i < 22; i++) {
    spawnSkyLantern((rng() - 0.5) * 32, 1.5 + rng() * 16, -12 - rng() * 24, true);
  }

  /* -------------------------------------------------------------------
     9. GPU FIREFLIES & STARDUST POINTS (Interactive Swirl)
     ------------------------------------------------------------------- */
  const flyCount = 220;
  const flyPositions = new Float32Array(flyCount * 3);
  const flyPhases = new Float32Array(flyCount);
  const flyScales = new Float32Array(flyCount);
  for (let i = 0; i < flyCount; i++) {
    flyPositions[i * 3] = (rng() - 0.5) * 24;
    flyPositions[i * 3 + 1] = 0.4 + rng() * 4.8;
    flyPositions[i * 3 + 2] = -12 + rng() * 26;
    flyPhases[i] = rng();
    flyScales[i] = 0.65 + rng() * 1.1;
  }
  const flyGeo = new THREE.BufferGeometry();
  flyGeo.setAttribute('position', new THREE.BufferAttribute(flyPositions, 3));
  flyGeo.setAttribute('aPhase', new THREE.BufferAttribute(flyPhases, 1));
  flyGeo.setAttribute('aScale', new THREE.BufferAttribute(flyScales, 1));
  const fireflyMat = createFireflyMaterial(preset, glowTex);
  const fireflies = new THREE.Points(flyGeo, fireflyMat);
  fireflies.frustumCulled = false;
  scene.add(fireflies);

  /* -------------------------------------------------------------------
     10. STATE & SMOOTH MOOD INTERPOLATION
     ------------------------------------------------------------------- */
  const state = {
    presetId: initialPresetId,
    candlesLit: true,
    litFactor: 1.0,
    dimTarget: 0.0,
    dimFactor: 0.0,
    cakeCut: false,
    cutting: false,
    cutStartMs: 0,
    breathLean: 0.0,
    envOpen: false,
    envFactor: 0.0,
    giftOpen: false,
    giftFactor: 0.0,
    mbBoost: 0.0,
    jarBurst: 0.0,
    bfFinale: false,
    bfAttractPos: new THREE.Vector3(),
    bfAttractTimer: 0.0,
    touchPos: new THREE.Vector3(0, 1.5, 4),
    touchStrength: 0.0
  };

  // Pre-allocated scratch objects for zero per-frame GC allocations
  const lerpTargets = {
    color: new THREE.Color()
  };
  const _midVec = new THREE.Vector3();
  const _nextPos = new THREE.Vector3();
  const _prevPos = new THREE.Vector3();
  const _lookTarget = new THREE.Vector3();
  const _bfFinaleCenter = new THREE.Vector3(0, 7.6, -18.0);

  function lerpCol(matOrCol, targetHex, alpha) {
    lerpTargets.color.set(targetHex);
    matOrCol.lerp(lerpTargets.color, alpha);
  }

  function applyPresetColors(p, ca) {
    lerpCol(skyMat.uniforms.uZenith.value, p.skyZenith, ca);
    lerpCol(skyMat.uniforms.uMid.value, p.skyMid, ca);
    lerpCol(skyMat.uniforms.uHorizon.value, p.skyHorizon, ca);
    lerpCol(skyMat.uniforms.uMoonTint.value, p.moonCore, ca);
    lerpCol(scene.fog.color, p.fogColor, ca);
    lerpCol(mistMat.uniforms.uColor.value, p.mistColor, ca);
    lerpCol(pondMat.uniforms.uDeep.value, p.pondDeep, ca);
    lerpCol(pondMat.uniforms.uReflect.value, p.pondReflect, ca);
    lerpCol(fireflyMat.uniforms.uColor.value, p.fireflyColor, ca);
    lerpCol(moonMat.color, p.moonCore, ca);
    lerpCol(moonMat.emissive, p.moonCore, ca);
    lerpCol(moonHaloMat.color, p.moonTint, ca);
    lerpCol(hemiLight.color, p.hemiSky, ca);
    lerpCol(hemiLight.groundColor, p.hemiGround, ca);
    lerpCol(moonLight.color, p.moonLightColor, ca);
    lerpCol(candleLight.color, p.candleColor, ca);
    if (pathGroup.userData.pathLight) lerpCol(pathGroup.userData.pathLight.color, p.candleColor, ca);
    lerpCol(frameMat.color, p.pavilionFrame, ca);
    lerpCol(trimMat.color, p.pavilionTrim, ca);
    lerpCol(glassMat.color, p.pavilionGlass, ca);
    lerpCol(floorMat.color, p.floorTint, ca);
    lerpCol(tableMat.color, p.tableTint, ca);
    lerpCol(runnerMat.color, p.runnerColor, ca);
    lerpCol(curtainMat.color, p.curtainColor, ca);
    lerpCol(curtainMat.sheenColor, p.cakeFoil, ca);
    lerpCol(rimStoneMat.color, p.pathStone, ca);
    lerpCol(stepMat.color, p.pathStone, ca);
    lerpTargets.color.set(p.fogColor).lerp(tmpC.set(p.skyHorizon), 0.45);
    ridgeMat.color.lerp(lerpTargets.color, ca);
    lerpCol(tulipFoliageMat.color, p.stemColor, ca);
    lerpCol(grassMat.color, p.stemColor, ca);
    lerpTargets.color.set(p.stemColor).multiplyScalar(0.95);
    treeCrownMat.color.lerp(lerpTargets.color, ca);
    lerpCol(tier1Mat.color, p.cakeTier1, ca);
    lerpCol(tier2Mat.color, p.cakeTier2, ca);
    lerpCol(accentMat.color, p.cakeAccent, ca);
    lerpCol(goldPipingMat.color, p.cakeFoil, ca);
    lerpCol(mbGoldMat.color, p.cakeFoil, ca);
    lerpCol(mbGoldMat.emissive, p.cakeFoil, ca);
    lerpCol(mbLight.color, p.cakeFoil, ca);
    lerpCol(envMat.color, p.envelopeColor, ca);
    lerpCol(sealMat.color, p.waxSeal, ca);
    lerpCol(giftMat.color, p.giftColor, ca);
    lerpCol(ribbonMat.color, p.giftRibbon, ca);
    lerpCol(lanternGlassMat.emissive, p.lanternColor, ca);
    lerpCol(skyLanternMat.color, p.lanternColor, ca);
    lerpCol(skyLanternMat.emissive, p.lanternColor, ca);
    lerpCol(ambientLanternHaloMat.color, p.lanternColor, ca);
    lerpCol(userLanternHaloMat.color, p.lanternColor, ca);
    lerpCol(bulbMat.emissive, p.candleColor, ca);
    lotusOuterMats.forEach((lm, idx) => {
      lerpTargets.color.set(lotusEmissives[idx]).lerp(tmpC.set(p.cakeAccent), 0.28);
      lm.emissive.lerp(lerpTargets.color, ca);
    });
    lerpCol(jFlyMat.color, p.fireflyColor, ca);
    lerpCol(jFlyMat.emissive, p.fireflyColor, ca);
    lerpCol(jarLight.color, p.fireflyColor, ca);
  }

  function applyPresetImmediateOrTarget(id, instant = false) {
    const p = PRESETS[id];
    if (!p) return;
    state.presetId = id;

    for (let i = 0; i < placed; i++) {
      tulipBlossoms.setColorAt(i, new THREE.Color(p.tulips[tulipColorIdx[i]]));
    }
    tulipBlossoms.instanceColor.needsUpdate = true;
    for (let i = 0; i < sTulipCount; i++) {
      sTulipBlo.setColorAt(i, new THREE.Color(p.tulips[i % p.tulips.length]));
    }
    sTulipBlo.instanceColor.needsUpdate = true;
    mbTulipMat.color.set(p.tulips[1]);
    mbTulipMat.emissive.set(p.tulips[1]);
    vaseTulipMats.forEach((m, i) => m.color.set(p.tulips[i]));
    balloons.forEach((b, i) => b.mat.color.set(p.balloons[i]));

    const cA = new THREE.Color(p.groundColor);
    const cB = new THREE.Color(p.groundAlt);
    const cF = new THREE.Color(p.fogColor);
    const colAttr = terrainGeo.attributes.color;
    for (let i = 0; i < colAttr.count; i++) {
      const x = tPos.getX(i);
      const z = tPos.getZ(i);
      const mixF = THREE.MathUtils.clamp((Math.sin(x * 0.45) * Math.cos(z * 0.45) + 1) * 0.5, 0, 1);
      const edgeFade = THREE.MathUtils.smoothstep(Math.hypot(x, z), 20, 52);
      tmpC.copy(cA).lerp(cB, mixF).lerp(cF, edgeFade);
      colAttr.setXYZ(i, tmpC.r, tmpC.g, tmpC.b);
    }
    colAttr.needsUpdate = true;

    if (instant) {
      applyPresetColors(p, 1.0);
    }
  }

  function applyPBRMaps(nextPbr) {
    if (!nextPbr) return;
    pbrBindings.forEach(({ mat, setKey, rx, ry, includeRoughness }) => {
      const set = nextPbr[setKey];
      if (!set) return;
      const tiled = tilePBR(set, rx, ry);
      mat.map = tiled.map;
      mat.normalMap = tiled.normalMap;
      if (includeRoughness) mat.roughnessMap = tiled.roughnessMap;
      mat.needsUpdate = true;
    });
  }
  if (pbr) applyPBRMaps(pbr);

  function update(elapsed, dt) {
    windTime.value = elapsed;
    skyMat.uniforms.uTime.value = elapsed;
    mistMat.uniforms.uTime.value = elapsed;
    pondMat.uniforms.uTime.value = elapsed;
    fireflyMat.uniforms.uTime.value = elapsed;
    fireflyMat.uniforms.uTouchPos.value.copy(state.touchPos);
    fireflyMat.uniforms.uTouchStrength.value = state.touchStrength;
    state.touchStrength = Math.max(0, state.touchStrength - dt * 0.85);
    if (state.bfAttractTimer > 0) state.bfAttractTimer = Math.max(0, state.bfAttractTimer - dt);

    const p = PRESETS[state.presetId];
    const ca = 1 - Math.exp(-3.4 * dt);
    applyPresetColors(p, ca);

    // Gentle floating lotus blossoms, bloom-on-open glow, & 3.8s pond ripple sparkle motes
    lotusGroups.forEach((lg) => {
      lg.group.position.y = lg.baseY + Math.sin(elapsed * 1.4 + lg.phase) * 0.008;
      lg.group.rotation.y = Math.sin(elapsed * 0.35 + lg.phase) * 0.08;
      const targetScale = lg.opened ? 1.14 : 1.0;
      lg.bloomScale += (targetScale - lg.bloomScale) * (1 - Math.exp(-2.8 * dt));
      lg.group.scale.setScalar(lg.bloomScale);
      const pulse = 0.85 + 0.15 * Math.sin(elapsed * 2.2 + lg.phase);
      const targetOp = (lg.opened ? 0.68 : 0.22) * pulse;
      lg.haloMat.opacity += (targetOp - lg.haloMat.opacity) * (1 - Math.exp(-2.4 * dt));
      const hSc = (lg.opened ? 0.44 : 0.32) * (0.94 + 0.08 * pulse);
      lg.halo.scale.set(hSc, hSc, 1);
    });
    pondMotes.forEach((pm) => {
      if (pm.age < 3.8) {
        pm.age += dt;
        const f = pm.age / 3.8;
        const r = 0.08 + f * pm.speed * 1.45;
        pm.sprite.position.set(
          pm.originX + Math.cos(pm.angle) * r,
          0.08 + Math.sin(f * Math.PI) * 0.32,
          pm.originZ + Math.sin(pm.angle) * r
        );
        pm.sprite.material.opacity = Math.sin(f * Math.PI) * 0.88;
      } else {
        pm.sprite.material.opacity = 0;
      }
    });

    // Moon breathing halo
    const breath = 0.5 + 0.5 * Math.cos(elapsed * 0.72);
    moonHalo.scale.setScalar(11.0 + breath * 1.4);
    moonHaloMat.opacity = 0.20 + breath * 0.06;

    // Dramatic unhurried cake ceremony room dimming (dimTarget: 0 normal -> 1 candlelight -> -0.22 swell!)
    state.dimFactor += (state.dimTarget - state.dimFactor) * (1 - Math.exp(-1.5 * dt));
    const roomMult = THREE.MathUtils.clamp(1.0 - state.dimFactor * 0.82, 0.14, 1.24);
    const moonDim = THREE.MathUtils.clamp(1.0 - state.dimFactor * 0.65, 0.30, 1.22);

    const targetLit = state.candlesLit ? 1.0 : 0.0;
    state.litFactor += (targetLit - state.litFactor) * (1 - Math.exp(-3.4 * dt));
    const flicker = 0.92 + Math.sin(elapsed * 11.3) * 0.05 + Math.cos(elapsed * 19.7) * 0.03;
    // Keep candle light gentle when room dims so white frosting stays textured without blooming
    candleLight.intensity = p.candleIntensity * (state.dimFactor > 0.2 ? 0.82 : 1.0) * state.litFactor * flicker;
    moonLight.intensity = THREE.MathUtils.lerp(p.moonLightIntensity * 1.42, p.moonLightIntensity, state.litFactor) * moonDim;
    hemiLight.intensity = THREE.MathUtils.lerp(p.hemiIntensity * 1.18, p.hemiIntensity, state.litFactor) * roomMult;
    if (pathGroup.userData.pathLight) {
      pathGroup.userData.pathLight.intensity = 3.2 * THREE.MathUtils.clamp(1.0 - state.dimFactor * 0.88, 0.12, 1.2);
    }
    lanternGlassMat.emissiveIntensity = THREE.MathUtils.clamp(0.95 * roomMult, 0.14, 1.25);

    state.breathLean = Math.max(0, state.breathLean - dt * 1.1);
    const windLean = Math.sin(elapsed * 1.15) * 0.02 + state.breathLean * 0.14;
    candleMats.forEach((fm) => {
      fm.uniforms.uTime.value = elapsed;
      fm.uniforms.uLit.value = state.litFactor;
      fm.uniforms.uWindLean.value = windLean;
    });
    smokeSprites.forEach((sm) => {
      if (sm.age < 5.0) {
        sm.age += dt;
        const frac = sm.age / 5.0;
        sm.sprite.position.y = sm.baseY + frac * 0.78;
        sm.sprite.position.x = sm.baseX + Math.sin(elapsed * 2.1 + sm.baseZ * 10) * 0.065 * frac;
        sm.sprite.scale.setScalar(0.06 + frac * 0.30);
        sm.sprite.material.opacity = (1 - frac) * 0.44;
      } else {
        sm.sprite.material.opacity = 0;
      }
    });

    // Unhurried 5.6s 3D Cake Cutting Ceremony:
    // 0..1.10s hover & poise -> 1.10..2.45s slice down -> 2.45..4.55s lift & turn slice -> 4.55..5.60s withdraw knife
    if (state.cutting) {
      const ct = Math.max(0, (performance.now() - state.cutStartMs) / 1000);
      knifeGroup.visible = true;

      if (ct < 1.10) {
        const u = ct / 1.10;
        const ease = u * u * (3 - 2 * u);
        cakeIntactGroup.visible = true;
        cakeCutGroup.visible = false;
        sliceGroup.visible = false;
        knifeGroup.position.set(0.06, THREE.MathUtils.lerp(1.06, 0.86, ease), 0.24);
        knifeGroup.rotation.set(0.20, 0.32, 0);
      } else if (ct < 2.45) {
        const u = (ct - 1.10) / 1.35;
        const ease = u * u * (3 - 2 * u);
        cakeIntactGroup.visible = false;
        cakeCutGroup.visible = true;
        sliceGroup.visible = true;
        knifeGroup.position.set(0.06, THREE.MathUtils.lerp(0.86, 0.22, ease), 0.24);
        knifeGroup.rotation.set(0.18, 0.32, 0);
        sliceGroup.position.set(0, 0, 0);
        sliceGroup.rotation.y = 0;
        sliceGroup.scale.setScalar(1.0);
      } else if (ct < 4.55) {
        const u = (ct - 2.45) / 2.10;
        const ease = u * u * (3 - 2 * u);
        cakeIntactGroup.visible = false;
        cakeCutGroup.visible = true;
        sliceGroup.visible = true;
        const sx = THREE.MathUtils.lerp(0, -0.10, ease);
        const sy = Math.sin(u * Math.PI) * 0.16 + THREE.MathUtils.lerp(0, -0.088, ease);
        const sz = THREE.MathUtils.lerp(0, 0.52, ease);
        sliceGroup.position.set(sx, sy, sz);
        sliceGroup.rotation.y = ease * 0.85;
        sliceGroup.scale.setScalar(THREE.MathUtils.lerp(1.0, 0.78, ease));
        knifeGroup.position.set(sx + 0.18, sy + 0.15, sz + 0.18);
        knifeGroup.rotation.set(0.05, 0.22, 0);
      } else if (ct < 5.60) {
        const u = (ct - 4.55) / 1.05;
        const ease = u * u * (3 - 2 * u);
        cakeIntactGroup.visible = false;
        cakeCutGroup.visible = true;
        sliceGroup.visible = true;
        sliceGroup.position.set(-0.10, -0.088, 0.52);
        sliceGroup.rotation.y = 0.85;
        sliceGroup.scale.setScalar(0.78);
        knifeGroup.position.set(THREE.MathUtils.lerp(0.08, 0.44, ease), THREE.MathUtils.lerp(0.03, 0.08, ease), THREE.MathUtils.lerp(0.66, 0.72, ease));
        knifeGroup.rotation.set(0.0, 0.65, -0.06);
      } else {
        cakeIntactGroup.visible = false;
        cakeCutGroup.visible = true;
        sliceGroup.visible = true;
        sliceGroup.position.set(-0.10, -0.088, 0.52);
        sliceGroup.rotation.y = 0.85;
        sliceGroup.scale.setScalar(0.78);
        knifeGroup.visible = false;
        state.cutting = false;
      }
    }

    // Curtain & hanging lantern breeze sway
    curtains.forEach((c, i) => {
      c.rotation.x = Math.sin(elapsed * 0.85 + i * 1.3) * 0.045;
    });
    hangingLanterns.forEach((l) => {
      l.rotation.z = Math.sin(elapsed * 0.9 + l.userData.phase) * 0.045;
      l.rotation.x = Math.cos(elapsed * 0.72 + l.userData.phase) * 0.03;
    });

    // Envelope flap & vellum card glide (unhurried)
    const envTarget = state.envOpen ? 1.0 : 0.0;
    state.envFactor += (envTarget - state.envFactor) * (1 - Math.exp(-2.4 * dt));
    flapPivot.rotation.x = state.envFactor * -2.25;
    vellumCard.position.z = state.envFactor * -0.18;
    vellumCard.position.y = 0.016 + state.envFactor * 0.06;
    vellumCard.rotation.x = state.envFactor * 0.24;

    // Gift #1 box hinged lid & luxury Moonlit Crystal Music Box (ALWAYS visible to keep shader program invariant!)
    const giftTarget = state.giftOpen ? 1.0 : 0.0;
    state.giftFactor += (giftTarget - state.giftFactor) * (1 - Math.exp(-2.1 * dt));
    giftLidPivot.rotation.x = state.giftFactor * -1.95;
    if (state.mbBoost > 0) state.mbBoost = Math.max(0, state.mbBoost - dt * 0.85);
    musicBoxGroup.visible = true;
    if (state.giftFactor <= 0.015) {
      musicBoxGroup.position.y = 0.08;
      musicBoxGroup.scale.setScalar(0.001);
      mbNotes.forEach((mn) => { mn.mat.opacity = 0; });
    } else {
      musicBoxGroup.position.y = 0.03 + state.giftFactor * 0.22;
      musicBoxGroup.scale.setScalar(0.68 + state.giftFactor * 0.36);
      const speedMult = 1.0 + state.mbBoost * 2.4;
      mbKeyPivot.rotation.x = elapsed * 2.1 * speedMult;
      mbSpinner.rotation.y = elapsed * 0.9 * speedMult;
      mbStars.forEach((st, i) => {
        const a = st.ang + elapsed * (0.95 + (i % 3) * 0.25) * speedMult;
        st.mesh.position.set(Math.cos(a) * st.rad, st.y + Math.sin(elapsed * 2.2 + i) * 0.012, Math.sin(a) * st.rad);
      });
      mbNotes.forEach((mn, i) => {
        const cyc = (elapsed * 0.36 + mn.phase) % 1;
        const r = 0.06 + cyc * 0.08;
        const a = mn.ang + cyc * 2.6;
        mn.sprite.position.set(Math.cos(a) * r, 0.24 + cyc * 0.24, Math.sin(a) * r);
        mn.mat.opacity = Math.sin(cyc * Math.PI) * 0.85 * state.giftFactor;
        const sc = 0.032 + Math.sin(cyc * Math.PI) * 0.024;
        mn.sprite.scale.set(sc, sc, 1);
      });
    }
    mbLight.intensity = (0.14 + state.mbBoost * 0.16) * state.giftFactor;

    // Jar cork pop & unhurried firefly swirl burst (~5.5s)
    if (state.jarBurst > 0) state.jarBurst = Math.max(0, state.jarBurst - dt * 0.18);
    cork.position.y = 0.365 + Math.sin(state.jarBurst * Math.PI) * 0.28;
    cork.rotation.z = state.jarBurst * 0.55;
    jarFlies.forEach((f) => {
      const ud = f.userData;
      const a = elapsed * ud.speed + ud.angle + state.jarBurst * 6.0;
      const lift = state.jarBurst > 0 ? Math.sin(state.jarBurst * Math.PI) * (0.55 + ud.burstPhase * 0.65) : 0;
      const r = ud.rad + lift * 0.42;
      f.position.set(Math.cos(a) * r, ud.baseY + lift + Math.sin(elapsed * 2 + ud.angle) * 0.02, Math.sin(a) * r);
    });
    jarLight.intensity = 0.14 + state.jarBurst * 1.35;

    // Spring-physics satin balloons with live dynamic string curves
    balloons.forEach((b) => {
      const targetX = b.anchor.x + Math.sin(elapsed * 0.72 + b.phase) * 0.22;
      const targetY = b.restY + Math.cos(elapsed * 0.9 + b.phase) * 0.11;
      const targetZ = b.anchor.z + Math.cos(elapsed * 0.65 + b.phase) * 0.18;
      const stiffness = 6.5;
      const damping = 0.88;
      b.vel.x = (b.vel.x + (targetX - b.pos.x) * stiffness * dt) * Math.pow(damping, dt * 60);
      b.vel.y = (b.vel.y + (targetY - b.pos.y) * stiffness * dt) * Math.pow(damping, dt * 60);
      b.vel.z = (b.vel.z + (targetZ - b.pos.z) * stiffness * dt) * Math.pow(damping, dt * 60);
      b.pos.addScaledVector(b.vel, dt);
      b.mesh.position.copy(b.pos);
      b.mesh.rotation.z = -(b.pos.x - b.anchor.x) * 0.45;
      b.mesh.rotation.x = (b.pos.z - b.anchor.z) * 0.45;

      _midVec.addVectors(b.anchor, b.pos).multiplyScalar(0.5);
      _midVec.x += Math.sin(elapsed * 1.1 + b.phase) * 0.06;
      const lArr = b.line.geometry.attributes.position.array;
      lArr[0] = b.anchor.x; lArr[1] = b.anchor.y; lArr[2] = b.anchor.z;
      lArr[3] = _midVec.x; lArr[4] = _midVec.y; lArr[5] = _midVec.z;
      lArr[6] = b.pos.x; lArr[7] = b.pos.y - 0.25; lArr[8] = b.pos.z;
      b.line.geometry.attributes.position.needsUpdate = true;
    });

    // Articulated flapping pastel 3D butterflies (tappable flutter spin, touch attraction, & finale swirl!)
    butterflies.forEach((bf) => {
      const t = elapsed * bf.speed + bf.phase;
      let tx = bf.home.x + Math.sin(t) * bf.radius;
      let ty = bf.home.y + Math.sin(t * 1.7) * 0.35;
      let tz = bf.home.z + Math.cos(t * 0.85) * bf.radius;

      let excited = false;
      if (bf.flutterTimer > 0) {
        bf.flutterTimer = Math.max(0, bf.flutterTimer - dt);
        excited = true;
        const spinA = elapsed * 4.8 + bf.phase;
        tx = bf.group.position.x + Math.cos(spinA) * 0.55;
        ty = bf.home.y + 0.55 + Math.sin(elapsed * 3.8 + bf.phase) * 0.32;
        tz = bf.group.position.z + Math.sin(spinA) * 0.55;
      } else if (state.bfFinale && bf.finaleSlot < 12) {
        const ang = elapsed * 0.85 + (bf.finaleSlot / 12) * Math.PI * 2;
        const rx = 4.6 + (bf.finaleSlot % 3) * 0.9;
        const ry = 1.9 + (bf.finaleSlot % 2) * 0.7;
        tx = _bfFinaleCenter.x + Math.cos(ang) * rx;
        ty = _bfFinaleCenter.y + Math.sin(ang * 1.5) * ry;
        tz = _bfFinaleCenter.z + Math.sin(ang) * 2.2;
      } else if (state.bfAttractTimer > 0) {
        const ang = elapsed * 1.6 + bf.phase;
        tx = state.bfAttractPos.x + Math.cos(ang) * 0.95;
        ty = state.bfAttractPos.y + 0.35 + Math.sin(ang * 1.3) * 0.35;
        tz = state.bfAttractPos.z + Math.sin(ang) * 0.95;
      } else if (state.touchStrength > 0.08 && bf.group.position.distanceTo(state.touchPos) < 5.0) {
        tx = THREE.MathUtils.lerp(tx, state.touchPos.x, 0.55);
        ty = THREE.MathUtils.lerp(ty, state.touchPos.y + 0.25, 0.55);
        tz = THREE.MathUtils.lerp(tz, state.touchPos.z, 0.55);
      }

      _nextPos.set(tx, ty, tz);
      const curPos = bf.group.position;
      _prevPos.copy(curPos);
      curPos.lerp(_nextPos, 1 - Math.exp(-(excited ? 4.4 : (state.bfFinale ? 2.6 : 1.8)) * dt));
      if (curPos.distanceToSquared(_prevPos) > 0.00001) {
        _lookTarget.subVectors(curPos, _prevPos).add(curPos);
        bf.group.lookAt(_lookTarget);
      }
      const flapHz = excited ? 16.0 : bf.flapHz;
      const flap = Math.sin(elapsed * flapHz * Math.PI * 0.65 + bf.phase) * (excited ? 1.05 : 0.92);
      bf.wR.rotation.y = flap;
      bf.wL.rotation.y = -flap;
    });

    // Golden sparkle dust burst on tapped butterfly (1.6s)
    bfSparkles.forEach((bs) => {
      if (bs.age < 1.6) {
        bs.age += dt;
        const f = bs.age / 1.6;
        const r = 0.08 + f * 0.85;
        bs.sprite.position.set(
          bs.ox + Math.cos(bs.ang + f * 2.2) * r,
          bs.oy + f * 0.55 + Math.sin(f * Math.PI) * 0.22,
          bs.oz + Math.sin(bs.ang + f * 2.2) * r
        );
        const s = 0.16 * Math.sin(f * Math.PI) + 0.04;
        bs.sprite.scale.set(s, s, 1);
        bs.mat.opacity = Math.sin(f * Math.PI) * 0.92;
      } else {
        bs.mat.opacity = 0;
      }
    });

    // Floating 3D sky lanterns
    for (let i = lanterns.length - 1; i >= 0; i--) {
      const l = lanterns[i];
      l.group.position.x += (l.vx + Math.sin(elapsed * 0.5 + l.phase) * 0.14) * dt;
      l.group.position.y += l.vy * dt;
      l.group.position.z += l.vz * dt;
      l.group.rotation.z = Math.sin(elapsed * 0.8 + l.phase) * 0.08;
      if (l.isAmbient && l.group.position.y > 26) {
        l.group.position.y = 1.2;
        l.group.position.x = (rng() - 0.5) * 32;
      } else if (!l.isAmbient && l.group.position.y > 30) {
        scene.remove(l.group);
        lanterns.splice(i, 1);
      }
    }
  }

  function extinguishCandles() {
    state.candlesLit = false;
    state.breathLean = 0;
    smokeSprites.forEach((sm, i) => { sm.age = i * 0.06; });
    return false;
  }

  function relightCandles() {
    state.candlesLit = true;
    state.breathLean = 0;
    return true;
  }

  function toggleCandles() {
    return state.candlesLit ? extinguishCandles() : relightCandles();
  }

  function setCeremonyDim(dimVal = 0) {
    state.dimTarget = THREE.MathUtils.clamp(Number(dimVal) || 0, -0.25, 1.0);
    return state.dimTarget;
  }

  function triggerCakeCut() {
    if (state.cutting || state.cakeCut) {
      if (state.cakeCut) {
        // Re-play cleanly if tapped again
        sliceGroup.position.set(0, 0, 0);
      } else return false;
    }
    state.cakeCut = true;
    state.cutting = true;
    state.cutStartMs = performance.now();
    return true;
  }

  function resetCakeCut() {
    state.cakeCut = false;
    state.cutting = false;
    cakeIntactGroup.visible = true;
    cakeCutGroup.visible = false;
    sliceGroup.visible = false;
    sliceGroup.position.set(0, 0, 0);
    sliceGroup.rotation.y = 0;
    sliceGroup.scale.setScalar(1.0);
    knifeGroup.visible = false;
  }

  function setBreathLean(amount) {
    state.breathLean = Math.max(0, Math.min(1, Number(amount) || 0));
  }

  function nudgeBalloon(idx, impulseVec) {
    const b = balloons[idx];
    if (!b) return;
    b.vel.add(impulseVec || new THREE.Vector3((Math.random() - 0.5) * 2.2, 2.2, (Math.random() - 0.5) * 2.2));
  }

  function triggerPondRipple(uv, worldPt = null) {
    if (uv) pondMat.uniforms.uRippleCenter.value.copy(uv);
    pondMat.uniforms.uRippleTime.value = windTime.value;
    const ox = worldPt ? worldPt.x - pondGroup.position.x : 0;
    const oz = worldPt ? worldPt.z - pondGroup.position.z : 0;
    pondMotes.forEach((pm) => {
      pm.originX = THREE.MathUtils.clamp(ox, -1.2, 1.2);
      pm.originZ = THREE.MathUtils.clamp(oz, -1.2, 1.2);
      pm.age = 0;
    });
  }

  function setButterflyFinale(active) {
    state.bfFinale = !!active;
  }

  function snapButterfliesToFinale() {
    state.bfFinale = true;
    const tNow = windTime.value;
    butterflies.forEach((bf) => {
      if (bf.finaleSlot < 12) {
        const ang = tNow * 0.85 + (bf.finaleSlot / 12) * Math.PI * 2;
        const rx = 4.6 + (bf.finaleSlot % 3) * 0.9;
        const ry = 1.9 + (bf.finaleSlot % 2) * 0.7;
        bf.group.position.set(
          _bfFinaleCenter.x + Math.cos(ang) * rx,
          _bfFinaleCenter.y + Math.sin(ang * 1.5) * ry,
          _bfFinaleCenter.z + Math.sin(ang) * 2.2
        );
      }
    });
  }

  function attractButterfliesToPoint(vec3, dur = 4.0) {
    if (!vec3) return;
    state.bfAttractPos.copy(vec3);
    state.bfAttractTimer = Math.max(0.5, dur);
  }

  function cycleMusicBoxSpin() {
    state.mbBoost = 1.0;
  }

  function markLotusOpened(idx) {
    const lg = lotusGroups[idx];
    if (!lg) return;
    lg.opened = true;
    const p = lg.group.position;
    pondMotes.forEach((pm) => {
      pm.originX = THREE.MathUtils.clamp(p.x, -1.2, 1.2);
      pm.originZ = THREE.MathUtils.clamp(p.z, -1.2, 1.2);
      pm.age = 0;
    });
  }

  function flutterButterfly(idx) {
    const bf = butterflies[idx];
    if (!bf) return null;
    bf.flutterTimer = 2.6;
    const wp = bf.group.position;
    bfSparkles.forEach((bs, s) => {
      bs.ox = wp.x;
      bs.oy = wp.y;
      bs.oz = wp.z;
      bs.age = s * 0.04;
    });
    return wp.clone();
  }

  function setTouchPoint(worldVec, strength = 1.0) {
    if (worldVec) state.touchPos.copy(worldVec);
    state.touchStrength = Math.max(state.touchStrength, strength);
  }

  function setPlaqueLanguage(opts) {
    drawEngravedPlaque(plaqueTex, opts);
  }

  return {
    interactive,
    state,
    update,
    setPreset: applyPresetImmediateOrTarget,
    setPlaqueLanguage,
    applyPBRMaps,
    toggleCandles,
    extinguishCandles,
    relightCandles,
    setCeremonyDim,
    triggerCakeCut,
    isCakeCut: () => state.cakeCut,
    resetCakeCut,
    setBreathLean,
    toggleEnvelope: () => (state.envOpen = !state.envOpen),
    triggerJar: () => { state.jarBurst = 1.0; },
    toggleGift: () => (state.giftOpen = !state.giftOpen),
    setGiftOpen: (open) => { state.giftOpen = !!open; },
    cycleMusicBoxSpin,
    openAllProps: () => { state.envOpen = true; state.giftOpen = true; state.jarBurst = 0.85; },
    nudgeBalloon,
    triggerPondRipple,
    markLotusOpened,
    flutterButterfly,
    setButterflyFinale,
    snapButterfliesToFinale,
    attractButterfliesToPoint,
    launchLantern: (x, y, z) => spawnSkyLantern(x, y, z, false),
    setTouchPoint,
    setPixelRatioUniform: (dpr) => { fireflyMat.uniforms.uPixelRatio.value = dpr; },
    catAnchorPoints: CAT_ANCHOR_POINTS,
    createHeroTulipBouquet,
    glowTex,
    sparkleTex,
    getGroundY
  };
}
