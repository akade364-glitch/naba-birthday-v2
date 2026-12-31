import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createCandleFlameMaterial } from './shaders.js';

/**
 * Loads real Poly Haven CC0 1K photogrammetry models into the shared scene
 * with automatic Box3 scaling and exact contact grounding.
 * Keeps chandelierLight mounted from Frame 0 (NUM_POINT_LIGHTS invariant -> zero shader stall!)
 * and supports deferred startLoading() so Priority-1 world entry stays instant.
 */
export function loadWorldDecor({ scene, preset, createHeroTulipBouquet, maxAnisotropy = 4, autoStart = false }) {
  const loader = new GLTFLoader();
  const aniso = Math.min(Math.max(1, maxAnisotropy), 8);
  const consoleTopAnchor = new THREE.Vector3(2.75, 1.08, -2.85);
  const BASE_CHANDELIER_INTENSITY = 1.8;

  // Mounted at Frame 0 so adding the chandelier later never recompiles every shader!
  const chandelierLight = new THREE.PointLight(preset.candleColor, 0.0, 10.5, 1.6);
  chandelierLight.position.set(0, 4.1, 0);
  scene.add(chandelierLight);

  const state = {
    started: false,
    loaded: false,
    loadedCount: 0,
    chandelierPivot: null,
    chandelierLight,
    chandelierReady: 0,
    chandelierReadyTarget: 0,
    dimTarget: 0,
    dimCurrent: 0,
    flameMats: []
  };
  const _col = new THREE.Color();
  let resolveReady = null;
  const ready = new Promise((res) => { resolveReady = res; });

  function tuneMaterials(root) {
    root.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true;
      o.receiveShadow = true;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (m.map) m.map.anisotropy = aniso;
        if (m.normalMap) m.normalMap.anisotropy = aniso;
        if (m.roughnessMap) m.roughnessMap.anisotropy = aniso;
      }
    });
  }

  function normalizeStanding(gltfScene, targetHeight) {
    const wrapper = new THREE.Group();
    const inner = gltfScene;
    inner.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(inner);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const scale = targetHeight / Math.max(0.001, size.y);
    inner.scale.setScalar(scale);
    inner.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
    wrapper.add(inner);
    wrapper.updateMatrixWorld(true);
    return { wrapper, topY: size.y * scale };
  }

  function normalizeHanging(gltfScene, targetWidth) {
    const wrapper = new THREE.Group();
    const inner = gltfScene;
    inner.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(inner);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const span = Math.max(size.x, size.z, 0.001);
    const scale = targetWidth / span;
    inner.scale.setScalar(scale);
    // Align top hook strictly at local y = 0 so hanging hangs cleanly below ceiling ridge
    inner.position.set(-center.x * scale, -box.max.y * scale, -center.z * scale);
    wrapper.add(inner);
    wrapper.updateMatrixWorld(true);
    return { wrapper, height: size.y * scale, radius: span * scale * 0.42 };
  }

  function startLoading() {
    if (state.started) return ready;
    state.started = true;

    const pChandelier = loader.loadAsync('world-assets/models/chandelier/Chandelier_02_1k.gltf')
      .then((gltf) => {
        tuneMaterials(gltf.scene);
        const { wrapper, height, radius } = normalizeHanging(gltf.scene, 1.45);
        const pivot = new THREE.Group();
        pivot.position.set(0, 5.12, 0);
        const chainRod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.014, 0.014, 0.84, 8),
          new THREE.MeshStandardMaterial({ color: preset.pavilionTrim, metalness: 0.82, roughness: 0.26 })
        );
        chainRod.position.y = 0.42;
        pivot.add(chainRod, wrapper);

        // 6 subtle glowing candle flame tips ringed near chandelier arms
        const flameGeo = new THREE.PlaneGeometry(0.042, 0.072);
        const armR = Math.min(0.56, Math.max(0.32, radius * 0.85));
        const armY = -height * 0.62;
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const fm = createCandleFlameMaterial();
          fm.uniforms.uSeed.value = 3.1 + i * 1.1;
          const f1 = new THREE.Mesh(flameGeo, fm);
          f1.position.set(Math.cos(a) * armR, armY, Math.sin(a) * armR);
          const f2 = f1.clone();
          f2.rotation.y = Math.PI / 2;
          pivot.add(f1, f2);
          state.flameMats.push(fm);
        }

        // Move already-compiled chandelierLight onto pivot (zero light-count change!)
        chandelierLight.position.set(0, -height - 0.08, 0);
        pivot.add(chandelierLight);

        scene.add(pivot);
        state.chandelierPivot = pivot;
        state.chandelierReadyTarget = 1.0;
        state.loadedCount++;
      });

    const pVase = loader.loadAsync('world-assets/models/vase/antique_ceramic_vase_01_1k.gltf')
      .then((gltf) => {
        tuneMaterials(gltf.scene);
        const placements = [
          { pos: [-2.25, 0.68, 4.35], height: 0.56, tulips: 5, bouquetScale: 0.72 },
          { pos: [2.25, 0.68, 4.35], height: 0.56, tulips: 5, bouquetScale: 0.72 },
          { pos: [-1.05, 1.028, -0.26], height: 0.30, tulips: 3, bouquetScale: 0.48 }
        ];
        placements.forEach((pl, idx) => {
          const cloned = gltf.scene.clone(true);
          const { wrapper, topY } = normalizeStanding(cloned, pl.height);
          wrapper.position.set(pl.pos[0], pl.pos[1], pl.pos[2]);
          wrapper.rotation.y = idx * 1.1;
          if (createHeroTulipBouquet) {
            const bouquet = createHeroTulipBouquet(pl.tulips, preset.tulips);
            bouquet.scale.setScalar(pl.bouquetScale);
            bouquet.position.y = Math.max(0.05, topY * 0.56);
            wrapper.add(bouquet);
          }
          scene.add(wrapper);
        });
        state.loadedCount++;
      });

    const pConsole = loader.loadAsync('world-assets/models/console/ClassicConsole_01_1k.gltf')
      .then((gltf) => {
        tuneMaterials(gltf.scene);
        const { wrapper, topY } = normalizeStanding(gltf.scene, 0.84);
        wrapper.position.set(2.75, 0.24, -2.85);
        wrapper.rotation.y = -0.55;
        scene.add(wrapper);
        consoleTopAnchor.set(2.75, 0.24 + topY, -2.85);
        state.loadedCount++;
      });

    Promise.allSettled([pChandelier, pVase, pConsole]).then((results) => {
      state.loaded = state.loadedCount > 0;
      results.forEach((r, i) => {
        if (r.status === 'rejected') {
          console.warn(`Decor model ${i} skipped:`, r.reason?.message || r.reason);
        }
      });
      if (resolveReady) resolveReady(state);
    });

    return ready;
  }

  if (autoStart) startLoading();

  function setPreset(p, ca = 1.0) {
    _col.set(p.candleColor);
    state.chandelierLight.color.lerp(_col, ca);
  }

  function setDimFactor(factor = 0) {
    state.dimTarget = THREE.MathUtils.clamp(Number(factor) || 0, -0.25, 1.0);
  }

  function update(elapsed, dt = 0.016) {
    if (state.chandelierPivot) {
      state.chandelierPivot.rotation.z = Math.sin(elapsed * 0.52) * 0.018;
      state.chandelierPivot.rotation.x = Math.cos(elapsed * 0.41) * 0.012;
    }
    state.chandelierReady += (state.chandelierReadyTarget - state.chandelierReady) * (1 - Math.exp(-2.8 * Math.max(0.001, dt)));
    state.dimCurrent += (state.dimTarget - state.dimCurrent) * (1 - Math.exp(-1.5 * Math.max(0.001, dt)));
    const mult = THREE.MathUtils.clamp(1.0 - state.dimCurrent * 0.85, 0.14, 1.25);
    state.chandelierLight.intensity = BASE_CHANDELIER_INTENSITY * mult * state.chandelierReady;

    const lean = Math.sin(elapsed * 1.15) * 0.016;
    const flameLit = THREE.MathUtils.clamp(1.0 - state.dimCurrent * 0.72, 0.22, 1.1);
    for (let i = 0; i < state.flameMats.length; i++) {
      state.flameMats[i].uniforms.uTime.value = elapsed;
      state.flameMats[i].uniforms.uWindLean.value = lean;
      state.flameMats[i].uniforms.uLit.value = flameLit;
    }
  }

  return {
    ready,
    startLoading,
    update,
    setPreset,
    setDimFactor,
    consoleTopAnchor,
    isLoaded: () => state.loaded,
    getLoadedCount: () => state.loadedCount
  };
}
