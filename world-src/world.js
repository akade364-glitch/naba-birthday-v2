import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { PRESETS } from './presets.js';
import {
  tilePBR,
  createMoonTextures,
  createFrostingBumpTexture,
  createMeadowTextures,
  createButterflyWingTexture,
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
  garden: new THREE.Vector3(0.45, 0.0, 6.25),
  entrance: new THREE.Vector3(-0.68, 0.24, 3.25),
  tableSide: new THREE.Vector3(0.42, 0.24, 1.18),
  lectern: new THREE.Vector3(1.55, 0.24, -2.55),
  terrace: new THREE.Vector3(0.52, 0.24, -7.65)
};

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
 * pavilion/terrace deck, and moonlit pond so zero terrain pokes through floor!
 */
export function getTerrainHeight(x, z) {
  const inDeck = Math.abs(x) < 5.8 && z > -9.6 && z < 4.7;
  const inPath = Math.abs(x) < 1.85 && z >= 4.0 && z <= 14.5;
  const dPond = Math.hypot(x - (-3.2), z - 8.9);
  if (inDeck || inPath || dPond < 2.25) return 0.0;

  const distDeck = Math.max(
    0,
    Math.max(Math.abs(x) - 5.8, z < -9.6 ? -9.6 - z : z > 4.7 ? z - 4.7 : 0)
  );
  const distPath = (z >= 4.0 && z <= 14.5) ? Math.max(0, Math.abs(x) - 1.85) : 10;
  const distPond = Math.max(0, dPond - 2.25);
  const mask = Math.min(
    THREE.MathUtils.smoothstep(distDeck, 0, 2.8),
    THREE.MathUtils.smoothstep(distPath, 0, 1.8),
    THREE.MathUtils.smoothstep(distPond, 0, 1.5)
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

export function buildWorld({ scene, pbr, initialPresetId = 'orangery' }) {
  const preset = PRESETS[initialPresetId];
  const windTime = { value: 0 };
  const rng = seededRand(20270101);
  const interactive = [];

  // Shared PBR tiled sets (zero duplicate GPU image uploads)
  const floorMaps = tilePBR(pbr.walnut, 3.5, 4.5);
  const tableMaps = tilePBR(pbr.walnut, 1.5, 0.9);
  const stonePathMaps = tilePBR(pbr.stone, 1.4, 1.4);
  const terraceMaps = tilePBR(pbr.stone, 3.2, 2.0);
  const velvetEnvMaps = tilePBR(pbr.velvet, 1.2, 1.2);
  const curtainMaps = tilePBR(pbr.velvet, 1.5, 3.2);
  const frostingBump = createFrostingBumpTexture();
  const meadowTex = createMeadowTextures();
  const moonTex = createMoonTextures();
  const wingTex = createButterflyWingTexture();
  const tulipPetalTex = createTulipPetalTexture();
  const foliageTex = createFoliageClusterTexture();
  const glowTex = createSoftGlowTexture();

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

  // Reflective Moonlit Pond (visible in Vista 0 left foreground alongside path)
  const pondGroup = new THREE.Group();
  pondGroup.position.set(-3.2, 0.03, 8.9);
  const pondMat = createPondWaterMaterial(preset);
  const pondMesh = new THREE.Mesh(new THREE.CircleGeometry(1.80, 48), pondMat);
  pondMesh.rotation.x = -Math.PI / 2;
  pondMesh.userData = { interact: 'pond' };
  pondGroup.add(pondMesh);
  interactive.push(pondMesh);

  // Natural carved rim stones around pond shoreline
  const rimStoneMat = new THREE.MeshStandardMaterial({
    map: stonePathMaps.map,
    normalMap: stonePathMaps.normalMap,
    roughnessMap: stonePathMaps.roughnessMap,
    color: new THREE.Color(preset.pathStone),
    roughness: 0.85
  });
  const rimGeo = new THREE.DodecahedronGeometry(0.20, 1);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const rad = 1.69 + Math.sin(i * 3.1) * 0.11;
    const st = new THREE.Mesh(rimGeo, rimStoneMat);
    st.scale.set(1.15 + rng() * 0.5, 0.34 + rng() * 0.22, 0.88 + rng() * 0.45);
    st.position.set(Math.cos(a) * rad, 0.02, Math.sin(a) * rad);
    st.rotation.y = a + rng() * 0.5;
    st.receiveShadow = true;
    pondGroup.add(st);
  }
  // Floating glowing lotus blossoms on water (interactive clue targets!)
  const lotusMat = new THREE.MeshStandardMaterial({
    color: '#F5E7E2',
    emissive: new THREE.Color(preset.cakeAccent),
    emissiveIntensity: 0.28,
    roughness: 0.5
  });
  [[-0.50, 0.36], [0.60, -0.40], [0.18, 0.72]].forEach(([lx, lz], idx) => {
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.20, 16), new THREE.MeshStandardMaterial({ color: preset.stemColor, roughness: 0.65 }));
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(lx, 0.015, lz);
    const flower = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.088, 7, 1, true), lotusMat);
    flower.rotation.x = Math.PI;
    flower.position.set(lx, 0.055, lz);
    flower.userData = { interact: 'lotus', idx };
    pondGroup.add(pad, flower);
    interactive.push(flower);
  });
  scene.add(pondGroup);

  // Stepping-stone garden path + wide entrance stairs
  const pathGroup = new THREE.Group();
  const stoneSlabGeo = new THREE.CylinderGeometry(0.62, 0.66, 0.06, 12);
  stoneSlabGeo.scale(1.18, 1.0, 0.72);
  for (let i = 0; i < 7; i++) {
    const sMesh = new THREE.Mesh(stoneSlabGeo, rimStoneMat);
    sMesh.position.set((i % 2 === 0 ? -0.14 : 0.14), 0.025, 12.2 - i * 1.12);
    sMesh.rotation.y = (rng() - 0.5) * 0.24;
    sMesh.receiveShadow = true;
    pathGroup.add(sMesh);
  }

  // Two wide steps up to pavilion deck (y=0.24)
  const stepMat = new THREE.MeshStandardMaterial({
    map: terraceMaps.map,
    normalMap: terraceMaps.normalMap,
    roughnessMap: terraceMaps.roughnessMap,
    color: new THREE.Color(preset.pathStone),
    roughness: 0.78
  });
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
  [[0, 0.28, 9.2, 24, 14], [-8.5, 0.34, 2.0, 14, 18], [8.5, 0.34, 2.0, 14, 18], [0, 0.24, -13.5, 34, 16]].forEach(([mx, my, mz, mw, mh]) => {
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

  // 20 Sculptural Nocturnal Garden Trees framing the perimeter (clear sightlines!)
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
  [[-6.4, -14.5, 1.05], [6.4, -14.5, 1.12], [-8.8, -17.5, 1.24], [8.8, -17.5, 1.18], [-8.6, -19.8, 1.05], [8.6, -19.8, 1.05]].forEach(([tx, tz, sc]) => {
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
    map: floorMaps.map,
    normalMap: floorMaps.normalMap,
    roughnessMap: floorMaps.roughnessMap,
    color: new THREE.Color(preset.floorTint),
    roughness: 0.36,
    clearcoat: 0.22,
    clearcoatRoughness: 0.42
  });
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
    map: curtainMaps.map,
    normalMap: curtainMaps.normalMap,
    roughnessMap: curtainMaps.roughnessMap,
    color: new THREE.Color(preset.curtainColor),
    roughness: 0.85,
    sheen: 0.9,
    sheenRoughness: 0.55,
    sheenColor: new THREE.Color(preset.cakeFoil),
    side: THREE.DoubleSide
  });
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
    map: tableMaps.map,
    normalMap: tableMaps.normalMap,
    roughnessMap: tableMaps.roughnessMap,
    color: new THREE.Color(preset.tableTint),
    roughness: 0.26,
    clearcoat: 0.42,
    clearcoatRoughness: 0.28
  });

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
    map: velvetEnvMaps.map,
    normalMap: velvetEnvMaps.normalMap,
    color: new THREE.Color(preset.runnerColor),
    roughness: 0.88,
    sheen: 0.65
  });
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

  const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.345, 0.24, 40), tier1Mat);
  tier1.position.y = 0.265;
  tier1.castShadow = true;
  tier1.receiveShadow = true;
  cakeGroup.add(tier1);

  const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.235, 0.20, 36), tier2Mat);
  tier2.position.y = 0.485;
  tier2.castShadow = true;
  tier2.receiveShadow = true;
  cakeGroup.add(tier2);

  // Piped buttercream pearls & accent berries/petals for macro zoom craft
  const pearlGeo = new THREE.SphereGeometry(0.022, 10, 8);
  const goldPipingMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.cakeFoil),
    metalness: 0.85,
    roughness: 0.24
  });
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const p1 = new THREE.Mesh(pearlGeo, i % 4 === 0 ? goldPipingMat : tier2Mat);
    p1.position.set(Math.cos(a) * 0.335, 0.382, Math.sin(a) * 0.335);
    cakeGroup.add(p1);
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const p2 = new THREE.Mesh(pearlGeo, i % 3 === 0 ? accentMat : tier2Mat);
    p2.scale.setScalar(0.82);
    p2.position.set(Math.cos(a) * 0.228, 0.582, Math.sin(a) * 0.228);
    cakeGroup.add(p2);
  }
  // Clustered berries & rose-gold foil accents on tier shoulders
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), accentMat);
    berry.position.set(Math.cos(a) * 0.285, 0.402, Math.sin(a) * 0.285);
    cakeGroup.add(berry);
  }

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
    const oz = Math.abs(ox) * -0.22;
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
  candleLight.shadow.mapSize.set(1024, 1024);
  candleLight.shadow.normalBias = 0.02;
  candleLight.shadow.bias = -0.0002;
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
    map: velvetEnvMaps.map,
    normalMap: velvetEnvMaps.normalMap,
    roughnessMap: velvetEnvMaps.roughnessMap,
    color: new THREE.Color(preset.envelopeColor),
    roughness: 0.85,
    sheen: 0.95,
    sheenRoughness: 0.5
  });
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
  const jarLight = new THREE.PointLight(preset.fireflyColor, 0.28, 1.8, 2.0);
  jarLight.position.y = 0.16;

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
    map: velvetEnvMaps.map,
    normalMap: velvetEnvMaps.normalMap,
    color: new THREE.Color(preset.giftColor),
    roughness: 0.82,
    sheen: 0.88
  });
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
  const lidRib1 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.06, 0.05), ribbonMat);
  lidRib1.position.set(0, 0.028, 0.16);
  const lidRib2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.35), ribbonMat);
  lidRib2.position.set(0, 0.028, 0.16);
  // Sculpted double bow on lid
  const bowL = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.016, 8, 18), ribbonMat);
  bowL.position.set(-0.052, 0.088, 0.16);
  bowL.rotation.set(0.3, 0.2, 0.55);
  const bowR = bowL.clone();
  bowR.position.x = 0.052;
  bowR.rotation.z = -0.55;
  giftLidPivot.add(lid, lidRib1, lidRib2, bowL, bowR);
  giftGroup.add(giftLidPivot);

  // Gift #1: Moonlit Crystal Music Box rising smoothly from the velvet box
  const musicBoxGroup = new THREE.Group();
  musicBoxGroup.position.set(0, 0.04, 0);
  musicBoxGroup.visible = false;

  const mbPorcelainMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#FAF3E6'),
    roughness: 0.16,
    metalness: 0.04,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12
  });
  const mbGoldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(preset.cakeFoil),
    metalness: 0.88,
    roughness: 0.20,
    emissive: new THREE.Color(preset.cakeFoil),
    emissiveIntensity: 0.18
  });
  const mbBase = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.124, 0.078, 28), mbPorcelainMat);
  mbBase.position.y = 0.039;
  mbBase.castShadow = true;
  const mbTrimBot = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.008, 8, 28), mbGoldMat);
  mbTrimBot.rotation.x = Math.PI / 2;
  mbTrimBot.position.y = 0.008;
  const mbTrimTop = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.007, 8, 28), mbGoldMat);
  mbTrimTop.rotation.x = Math.PI / 2;
  mbTrimTop.position.y = 0.078;

  // Rotating golden wind-up key on side of base
  const mbKeyPivot = new THREE.Group();
  mbKeyPivot.position.set(0.126, 0.040, 0);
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
  mbSpinner.position.y = 0.082;

  const mbTulipMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(preset.tulips[0]),
    emissive: new THREE.Color(preset.tulips[0]),
    emissiveIntensity: 0.42,
    map: tulipPetalTex.map,
    alphaTest: 0.22,
    roughness: 0.35,
    sheen: 0.65,
    side: THREE.DoubleSide
  });
  const mbTulipStem = new THREE.Mesh(foliageGeo, tulipFoliageMat);
  const mbTulipHead = new THREE.Mesh(blossomGeo, mbTulipMat);
  const mbTulipStamen = new THREE.Mesh(stamenGeo, stamenMat);
  const mbMiniTulip = new THREE.Group();
  mbMiniTulip.add(mbTulipStem, mbTulipHead, mbTulipStamen);
  mbMiniTulip.scale.setScalar(0.14);
  mbMiniTulip.position.set(0, 0.0, 0);
  mbSpinner.add(mbMiniTulip);

  // Sculpted golden 3D crescent moon arching above the miniature tulip
  const mbCrescent = new THREE.Mesh(
    new THREE.TorusGeometry(0.036, 0.007, 8, 22, Math.PI * 1.38),
    mbGoldMat
  );
  mbCrescent.position.set(0.022, 0.132, 0);
  mbCrescent.rotation.z = -0.85;
  mbSpinner.add(mbCrescent);

  // 10 orbiting golden stardust spheres inside dome
  const mbStarGeo = new THREE.SphereGeometry(0.0055, 6, 6);
  const mbStarMat = new THREE.MeshBasicMaterial({ color: '#FFF0C2' });
  const mbStars = [];
  for (let i = 0; i < 10; i++) {
    const s = new THREE.Mesh(mbStarGeo, mbStarMat);
    mbSpinner.add(s);
    mbStars.push({ mesh: s, ang: (i / 10) * Math.PI * 2, rad: 0.056 + (i % 2) * 0.018, y: 0.045 + (i % 5) * 0.026 });
  }

  // Crystal glass bell dome
  const mbDomeMat = new THREE.MeshPhysicalMaterial({
    color: '#FFF9F0',
    transparent: true,
    opacity: 0.26,
    roughness: 0.06,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    depthWrite: false
  });
  const mbDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.106, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.56),
    mbDomeMat
  );
  mbDome.position.y = 0.076;
  mbDome.scale.set(1, 1.62, 1);

  const mbLight = new THREE.PointLight(preset.cakeFoil, 0.0, 1.6, 2.0);
  mbLight.position.set(0, 0.18, 0);

  musicBoxGroup.add(mbBase, mbTrimBot, mbTrimTop, mbKeyPivot, mbSpinner, mbDome, mbLight);
  giftGroup.add(musicBoxGroup);
  const giftHit = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.46, 0.52),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  giftHit.position.y = 0.18;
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
    bMesh.castShadow = true;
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
     7. 16 ARTICULATED 3D FLAPPING SILK BUTTERFLIES
     ------------------------------------------------------------------- */
  const butterflies = [];
  const wingGeo = new THREE.PlaneGeometry(0.14, 0.14, 2, 2);
  wingGeo.translate(0.07, 0, 0);
  // Subtle organic wing camber
  const wPos = wingGeo.attributes.position;
  for (let i = 0; i < wPos.count; i++) {
    wPos.setZ(i, Math.sin(wPos.getX(i) * 18) * 0.014);
  }
  wingGeo.computeVertexNormals();
  const bfMat = new THREE.MeshStandardMaterial({
    map: wingTex,
    color: new THREE.Color(preset.butterflyTint),
    emissive: new THREE.Color(preset.butterflyTint),
    emissiveIntensity: 0.14,
    transparent: true,
    alphaTest: 0.04,
    side: THREE.DoubleSide,
    roughness: 0.45
  });
  for (let i = 0; i < 16; i++) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.055, 4, 6), frameMat);
    body.rotation.x = Math.PI / 2;
    const wR = new THREE.Mesh(wingGeo, bfMat);
    const wL = new THREE.Mesh(wingGeo, bfMat);
    wL.scale.x = -1;
    wR.rotation.x = Math.PI / 2;
    wL.rotation.x = Math.PI / 2;
    g.add(body, wR, wL);
    const homeZone = i < 6 ? 'garden' : i < 11 ? 'pavilion' : 'terrace';
    const cx = (rng() - 0.5) * (homeZone === 'pavilion' ? 4.8 : 9.0);
    const cy = homeZone === 'pavilion' ? 1.55 + rng() * 1.4 : 0.9 + rng() * 2.2;
    const cz = homeZone === 'garden' ? 5.5 + rng() * 6.5 : homeZone === 'pavilion' ? -2.8 + rng() * 5.6 : -5.0 - rng() * 5.5;
    g.position.set(cx, cy, cz);
    const sc = 0.78 + rng() * 0.55;
    g.scale.setScalar(sc);
    scene.add(g);
    butterflies.push({
      group: g, wL, wR,
      home: new THREE.Vector3(cx, cy, cz),
      phase: rng() * Math.PI * 2,
      speed: 0.55 + rng() * 0.55,
      flapHz: 7.0 + rng() * 3.0,
      radius: 1.0 + rng() * 1.4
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
    breathLean: 0.0,
    envOpen: false,
    envFactor: 0.0,
    giftOpen: false,
    giftFactor: 0.0,
    jarBurst: 0.0,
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
    lerpCol(bfMat.color, p.butterflyTint, ca);
    lerpCol(bfMat.emissive, p.butterflyTint, ca);
    lerpCol(jFlyMat.color, p.fireflyColor, ca);
    lerpCol(jFlyMat.emissive, p.fireflyColor, ca);
    lerpCol(jarLight.color, p.fireflyColor, ca);
  }

  function applyPresetImmediateOrTarget(id, instant = false) {
    const p = PRESETS[id];
    if (!p) return;
    state.presetId = id;

    // Instant crisp updates for instanced tulip colors & discrete textures
    for (let i = 0; i < placed; i++) {
      tulipBlossoms.setColorAt(i, new THREE.Color(p.tulips[tulipColorIdx[i]]));
    }
    tulipBlossoms.instanceColor.needsUpdate = true;
    mbTulipMat.color.set(p.tulips[0]);
    mbTulipMat.emissive.set(p.tulips[0]);
    vaseTulipMats.forEach((m, i) => m.color.set(p.tulips[i]));
    balloons.forEach((b, i) => b.mat.color.set(p.balloons[i]));

    // Terrain vertex colors refresh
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

  function update(elapsed, dt) {
    windTime.value = elapsed;
    skyMat.uniforms.uTime.value = elapsed;
    mistMat.uniforms.uTime.value = elapsed;
    pondMat.uniforms.uTime.value = elapsed;
    fireflyMat.uniforms.uTime.value = elapsed;
    fireflyMat.uniforms.uTouchPos.value.copy(state.touchPos);
    fireflyMat.uniforms.uTouchStrength.value = state.touchStrength;
    state.touchStrength = Math.max(0, state.touchStrength - dt * 0.85);

    const p = PRESETS[state.presetId];
    const ca = 1 - Math.exp(-3.4 * dt);

    // Smooth mood transitions
    applyPresetColors(p, ca);

    // Moon breathing halo
    const breath = 0.5 + 0.5 * Math.cos(elapsed * 0.72);
    moonHalo.scale.setScalar(11.0 + breath * 1.4);
    moonHaloMat.opacity = 0.20 + breath * 0.06;

    // Candles lit/extinguished dynamic room lighting shift!
    const targetLit = state.candlesLit ? 1.0 : 0.0;
    state.litFactor += (targetLit - state.litFactor) * (1 - Math.exp(-5.0 * dt));
    const flicker = 0.92 + Math.sin(elapsed * 11.3) * 0.05 + Math.cos(elapsed * 19.7) * 0.03;
    candleLight.intensity = p.candleIntensity * state.litFactor * flicker;
    // When candles go out, cool moonlight rises slightly for cinematic contrast!
    moonLight.intensity = THREE.MathUtils.lerp(p.moonLightIntensity * 1.48, p.moonLightIntensity, state.litFactor);
    hemiLight.intensity = THREE.MathUtils.lerp(p.hemiIntensity * 1.25, p.hemiIntensity, state.litFactor);

    state.breathLean = Math.max(0, state.breathLean - dt * 1.4);
    const windLean = Math.sin(elapsed * 1.15) * 0.02 + state.breathLean * 0.14;
    candleMats.forEach((fm) => {
      fm.uniforms.uTime.value = elapsed;
      fm.uniforms.uLit.value = state.litFactor;
      fm.uniforms.uWindLean.value = windLean;
    });
    // Billboards face rough table front smoothly or keep orthogonal cross planes
    smokeSprites.forEach((sm) => {
      if (sm.age < 2.4) {
        sm.age += dt;
        const frac = sm.age / 2.4;
        sm.sprite.position.y = sm.baseY + frac * 0.48;
        sm.sprite.position.x = sm.baseX + Math.sin(elapsed * 2.5 + sm.baseZ * 10) * 0.04 * frac;
        sm.sprite.scale.setScalar(0.06 + frac * 0.24);
        sm.sprite.material.opacity = (1 - frac) * 0.42;
      } else {
        sm.sprite.material.opacity = 0;
      }
    });

    // Curtain & hanging lantern breeze sway
    curtains.forEach((c, i) => {
      c.rotation.x = Math.sin(elapsed * 0.85 + i * 1.3) * 0.045;
    });
    hangingLanterns.forEach((l) => {
      l.rotation.z = Math.sin(elapsed * 0.9 + l.userData.phase) * 0.045;
      l.rotation.x = Math.cos(elapsed * 0.72 + l.userData.phase) * 0.03;
    });

    // Envelope flap & vellum card glide
    const envTarget = state.envOpen ? 1.0 : 0.0;
    state.envFactor += (envTarget - state.envFactor) * (1 - Math.exp(-5.0 * dt));
    flapPivot.rotation.x = state.envFactor * -2.25;
    vellumCard.position.z = state.envFactor * -0.18;
    vellumCard.position.y = 0.016 + state.envFactor * 0.06;
    vellumCard.rotation.x = state.envFactor * 0.24;

    // Gift #1 box hinged lid & Moonlit Crystal Music Box
    const giftTarget = state.giftOpen ? 1.0 : 0.0;
    state.giftFactor += (giftTarget - state.giftFactor) * (1 - Math.exp(-4.5 * dt));
    giftLidPivot.rotation.x = state.giftFactor * -1.95;
    const mbVis = state.giftFactor > 0.03;
    musicBoxGroup.visible = mbVis;
    if (mbVis) {
      musicBoxGroup.position.y = 0.03 + state.giftFactor * 0.22;
      musicBoxGroup.scale.setScalar(0.68 + state.giftFactor * 0.36);
      mbKeyPivot.rotation.x = elapsed * 2.1;
      mbSpinner.rotation.y = elapsed * 0.85;
      mbStars.forEach((st, i) => {
        const a = st.ang + elapsed * (0.95 + (i % 3) * 0.25);
        st.mesh.position.set(Math.cos(a) * st.rad, st.y + Math.sin(elapsed * 2.2 + i) * 0.012, Math.sin(a) * st.rad);
      });
    }
    mbLight.intensity = 0.42 * state.giftFactor;

    // Jar cork pop & firefly swirl burst
    if (state.jarBurst > 0) state.jarBurst = Math.max(0, state.jarBurst - dt * 0.42);
    cork.position.y = 0.365 + Math.sin(state.jarBurst * Math.PI) * 0.28;
    cork.rotation.z = state.jarBurst * 0.55;
    jarFlies.forEach((f) => {
      const ud = f.userData;
      const a = elapsed * ud.speed + ud.angle + state.jarBurst * 6.0;
      const lift = state.jarBurst > 0 ? Math.sin(state.jarBurst * Math.PI) * (0.55 + ud.burstPhase * 0.65) : 0;
      const r = ud.rad + lift * 0.42;
      f.position.set(Math.cos(a) * r, ud.baseY + lift + Math.sin(elapsed * 2 + ud.angle) * 0.02, Math.sin(a) * r);
    });
    jarLight.intensity = 0.28 + state.jarBurst * 1.45;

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

    // Articulated flapping 3D butterflies (attracted softly to touch point!)
    butterflies.forEach((bf) => {
      const t = elapsed * bf.speed + bf.phase;
      let tx = bf.home.x + Math.sin(t) * bf.radius;
      let ty = bf.home.y + Math.sin(t * 1.7) * 0.35;
      let tz = bf.home.z + Math.cos(t * 0.85) * bf.radius;
      if (state.touchStrength > 0.08 && bf.group.position.distanceTo(state.touchPos) < 5.0) {
        tx = THREE.MathUtils.lerp(tx, state.touchPos.x, 0.55);
        ty = THREE.MathUtils.lerp(ty, state.touchPos.y + 0.25, 0.55);
        tz = THREE.MathUtils.lerp(tz, state.touchPos.z, 0.55);
      }
      _nextPos.set(tx, ty, tz);
      const curPos = bf.group.position;
      _prevPos.copy(curPos);
      curPos.lerp(_nextPos, 1 - Math.exp(-1.8 * dt));
      if (curPos.distanceToSquared(_prevPos) > 0.00001) {
        _lookTarget.subVectors(curPos, _prevPos).add(curPos);
        bf.group.lookAt(_lookTarget);
      }
      const flap = Math.sin(elapsed * bf.flapHz * Math.PI * 0.65 + bf.phase) * 0.92;
      bf.wR.rotation.y = flap;
      bf.wL.rotation.y = -flap;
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

  function setBreathLean(amount) {
    state.breathLean = Math.max(0, Math.min(1, Number(amount) || 0));
  }

  function nudgeBalloon(idx, impulseVec) {
    const b = balloons[idx];
    if (!b) return;
    b.vel.add(impulseVec || new THREE.Vector3((Math.random() - 0.5) * 2.2, 2.2, (Math.random() - 0.5) * 2.2));
  }

  function triggerPondRipple(uv) {
    if (uv) pondMat.uniforms.uRippleCenter.value.copy(uv);
    pondMat.uniforms.uRippleTime.value = windTime.value;
  }

  function setTouchPoint(worldVec, strength = 1.0) {
    if (worldVec) state.touchPos.copy(worldVec);
    state.touchStrength = Math.max(state.touchStrength, strength);
  }

  return {
    interactive,
    state,
    update,
    setPreset: applyPresetImmediateOrTarget,
    toggleCandles,
    extinguishCandles,
    relightCandles,
    setBreathLean,
    toggleEnvelope: () => (state.envOpen = !state.envOpen),
    triggerJar: () => { state.jarBurst = 1.0; },
    toggleGift: () => (state.giftOpen = !state.giftOpen),
    openAllProps: () => { state.envOpen = true; state.giftOpen = true; state.jarBurst = 0.85; },
    nudgeBalloon,
    triggerPondRipple,
    launchLantern: (x, y, z) => spawnSkyLantern(x, y, z, false),
    setTouchPoint,
    setPixelRatioUniform: (dpr) => { fireflyMat.uniforms.uPixelRatio.value = dpr; },
    catAnchorPoints: CAT_ANCHOR_POINTS,
    createHeroTulipBouquet,
    glowTex,
    getGroundY
  };
}
