import * as THREE from 'three';

const POND_CENTER = new THREE.Vector3(-3.2, -0.025, 8.9);
const PERCH_A = new THREE.Vector3(-0.48, 1.13, -8.12); // Terrace balustrade
const PERCH_B = new THREE.Vector3(1.70, 4.44, 4.00);   // Pavilion entrance arch cap

function buildKoiGeometry() {
  // Smooth tapered carp body (nose along +Z)
  const pts = [
    new THREE.Vector2(0.001, -0.11),
    new THREE.Vector2(0.018, -0.08),
    new THREE.Vector2(0.036, -0.02),
    new THREE.Vector2(0.042, 0.04),
    new THREE.Vector2(0.032, 0.09),
    new THREE.Vector2(0.001, 0.12)
  ];
  const body = new THREE.LatheGeometry(pts, 12);
  body.rotateX(Math.PI / 2);
  body.scale(0.72, 0.92, 1.0);
  return body;
}

function buildMoonBird() {
  const g = new THREE.Group();
  const plumageMat = new THREE.MeshStandardMaterial({
    color: '#FAF6EE',
    emissive: '#EDE4D2',
    emissiveIntensity: 0.14,
    roughness: 0.62
  });
  const beakMat = new THREE.MeshStandardMaterial({ color: '#E0AC62', roughness: 0.4 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#141316', roughness: 0.15, metalness: 0.25 });

  // Plump dove body (+Z forward)
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), plumageMat);
  body.scale.set(0.86, 0.92, 1.38);
  body.position.set(0, 0.055, 0);
  body.castShadow = true;

  // Articulated head pivot
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.105, 0.068);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), plumageMat);
  const crest = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.048, 6), plumageMat);
  crest.position.set(0, 0.042, -0.022);
  crest.rotation.x = -0.68;
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.032, 6), beakMat);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, -0.002, 0.048);
  const eyeGeo = new THREE.SphereGeometry(0.007, 6, 6);
  const eL = new THREE.Mesh(eyeGeo, eyeMat);
  eL.position.set(0.028, 0.008, 0.028);
  const eR = new THREE.Mesh(eyeGeo, eyeMat);
  eR.position.set(-0.028, 0.008, 0.028);
  headPivot.add(head, crest, beak, eL, eR);

  // Tail fan pivot
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.052, -0.088);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.010, 0.115), plumageMat);
  tail.position.set(0, 0.008, -0.05);
  tail.rotation.x = 0.22;
  tailPivot.add(tail);

  // Sculpted flapping wings
  const wingGeo = new THREE.PlaneGeometry(0.18, 0.095, 3, 1);
  wingGeo.translate(0.09, 0, 0);
  const wp = wingGeo.attributes.position;
  for (let i = 0; i < wp.count; i++) {
    const x = Math.max(0, wp.getX(i));
    wp.setY(i, wp.getY(i) * (1 - (x / 0.19) * 0.62));
    wp.setZ(i, -Math.pow(x / 0.18, 1.5) * 0.025);
  }
  wingGeo.computeVertexNormals();
  const wingMat = new THREE.MeshStandardMaterial({
    color: '#FBF7F0',
    emissive: '#EDE4D2',
    emissiveIntensity: 0.12,
    roughness: 0.65,
    side: THREE.DoubleSide
  });

  const wRPivot = new THREE.Group();
  wRPivot.position.set(0.045, 0.078, 0.01);
  const wR = new THREE.Mesh(wingGeo, wingMat);
  wR.rotation.x = -Math.PI / 2;
  wRPivot.add(wR);

  const wLPivot = new THREE.Group();
  wLPivot.position.set(-0.045, 0.078, 0.01);
  const wL = new THREE.Mesh(wingGeo, wingMat);
  wL.rotation.x = -Math.PI / 2;
  wL.scale.x = -1;
  wLPivot.add(wL);

  g.add(body, headPivot, tailPivot, wRPivot, wLPivot);
  g.scale.setScalar(1.22);
  return { group: g, headPivot, tailPivot, wLPivot, wRPivot };
}

/**
 * Adds living nocturnal companions:
 * - 4 articulated koi fish swimming inside the moonlit pond
 * - White Moon Bird hopping/flying between terrace balustrade and pavilion arch
 * - Guiding Golden Firefly orb leading the eye to the next story moment
 */
export function createCompanions({ scene, interactive, preset, glowTex }) {
  const _tmp = new THREE.Vector3();
  const _target = new THREE.Vector3();
  const _col = new THREE.Color();

  /* --- 1. 4 Articulated Pond Koi Fish --- */
  const koiBodyGeo = buildKoiGeometry();
  const tailFinGeo = new THREE.PlaneGeometry(0.008, 0.068, 1, 1);
  tailFinGeo.translate(0, -0.025, 0);
  const sideFinGeo = new THREE.PlaneGeometry(0.048, 0.028);
  const koiColors = ['#F08A38', '#F7F2E8', '#E46458', '#EBC268'];
  const koi = [];

  for (let i = 0; i < 4; i++) {
    const fg = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: koiColors[i],
      emissive: koiColors[i],
      emissiveIntensity: 0.28,
      roughness: 0.28,
      metalness: 0.1
    });
    const finMat = new THREE.MeshStandardMaterial({
      color: '#FFF4E4',
      emissive: koiColors[i],
      emissiveIntensity: 0.22,
      roughness: 0.4,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });
    const body = new THREE.Mesh(koiBodyGeo, mat);
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0, -0.10);
    const tail = new THREE.Mesh(tailFinGeo, finMat);
    tail.rotation.x = Math.PI / 2;
    tail.rotation.y = Math.PI / 2;
    tail.scale.set(1.0, 1.35, 1.0);
    tailPivot.add(tail);

    const pL = new THREE.Mesh(sideFinGeo, finMat);
    pL.rotation.x = -Math.PI / 2;
    pL.position.set(0.036, -0.005, 0.03);
    pL.rotation.z = -0.35;
    const pR = pL.clone();
    pR.position.x = -0.036;
    pR.rotation.z = 0.35;

    fg.add(body, tailPivot, pL, pR);
    fg.scale.setScalar(0.95 + (i % 2) * 0.22);
    scene.add(fg);

    koi.push({
      group: fg,
      tailPivot,
      angle: (i / 4) * Math.PI * 2,
      rx: 0.48 + (i % 3) * 0.34,
      rz: 0.42 + ((i + 1) % 3) * 0.32,
      speed: 0.36 + i * 0.08,
      phase: i * 1.9,
      dir: i % 2 === 0 ? 1 : -1
    });
  }

  let attractPos = null;
  let attractTimer = 0;

  /* --- 2. Articulated White Moon Bird --- */
  const bird = buildMoonBird();
  bird.group.position.copy(PERCH_A);
  bird.group.rotation.y = 0.45;
  const birdHit = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 10, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  birdHit.position.set(0, 0.08, 0);
  birdHit.userData = { interact: 'bird' };
  bird.group.add(birdHit);
  interactive.push(birdHit);
  scene.add(bird.group);

  let birdPerch = 0; // 0 = terrace balustrade, 1 = pavilion front arch cap
  const birdFlight = {
    active: false,
    t: 0,
    dur: 2.35,
    from: PERCH_A.clone(),
    to: PERCH_B.clone()
  };

  /* --- 3. Guiding Golden Firefly (نجمة الدليل) --- */
  const guideGroup = new THREE.Group();
  const guideTarget = new THREE.Vector3(-3.2, 0.58, 8.9);
  guideGroup.position.copy(guideTarget);

  const guideCoreMat = new THREE.MeshStandardMaterial({
    color: '#FFF4D0',
    emissive: new THREE.Color(preset.fireflyColor),
    emissiveIntensity: 2.6,
    roughness: 0.2
  });
  const guideCore = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), guideCoreMat);
  const guideHaloMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: new THREE.Color(preset.fireflyColor),
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const guideHalo = new THREE.Sprite(guideHaloMat);
  guideHalo.scale.set(0.55, 0.55, 1);
  guideGroup.add(guideCore, guideHalo);

  const motes = [];
  const moteGeo = new THREE.SphereGeometry(0.0085, 6, 6);
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(moteGeo, guideCoreMat);
    m.userData = { angle: (i / 8) * Math.PI * 2, rad: 0.08 + (i % 3) * 0.045, speed: 1.9 + i * 0.22 };
    guideGroup.add(m);
    motes.push(m);
  }
  scene.add(guideGroup);

  function attractKoiToPondPoint(worldVec) {
    if (!worldVec) return;
    attractPos = attractPos || new THREE.Vector3();
    attractPos.copy(worldVec);
    attractPos.y = POND_CENTER.y;
    const dx = attractPos.x - POND_CENTER.x;
    const dz = attractPos.z - POND_CENTER.z;
    const d = Math.hypot(dx, dz);
    if (d > 1.28) {
      attractPos.x = POND_CENTER.x + (dx / d) * 1.28;
      attractPos.z = POND_CENTER.z + (dz / d) * 1.28;
    }
    attractTimer = 3.5;
  }

  function hopBird() {
    if (birdFlight.active) return;
    birdFlight.from.copy(birdPerch === 0 ? PERCH_A : PERCH_B);
    birdPerch = birdPerch === 0 ? 1 : 0;
    birdFlight.to.copy(birdPerch === 0 ? PERCH_A : PERCH_B);
    birdFlight.t = 0;
    birdFlight.active = true;
  }

  function setGuideTarget(vec3) {
    if (!vec3) return;
    if (Array.isArray(vec3)) guideTarget.set(vec3[0], vec3[1], vec3[2]);
    else guideTarget.copy(vec3);
  }

  function setPreset(p, ca = 1.0) {
    _col.set(p.fireflyColor);
    guideCoreMat.emissive.lerp(_col, ca);
    guideHaloMat.color.lerp(_col, ca);
  }

  function update(elapsed, dt) {
    // 1. Koi swimming (smooth ellipse + temporary attraction to ripple)
    if (attractTimer > 0) attractTimer = Math.max(0, attractTimer - dt);
    koi.forEach((f, idx) => {
      const a = elapsed * f.speed * f.dir + f.angle;
      let tx = POND_CENTER.x + Math.cos(a) * f.rx;
      let tz = POND_CENTER.z + Math.sin(a * 0.92) * f.rz;
      if (attractTimer > 0 && attractPos && idx < 2) {
        const pull = Math.min(1, attractTimer / 1.5) * 0.72;
        tx = THREE.MathUtils.lerp(tx, attractPos.x + (idx === 0 ? 0.14 : -0.14), pull);
        tz = THREE.MathUtils.lerp(tz, attractPos.z + (idx === 0 ? 0.08 : -0.10), pull);
      }
      _target.set(tx, POND_CENTER.y, tz);
      _tmp.copy(f.group.position);
      if (f.group.position.lengthSq() < 0.01) f.group.position.copy(_target);
      else f.group.position.lerp(_target, 1 - Math.exp(-2.1 * dt));
      const dx = f.group.position.x - _tmp.x;
      const dz = f.group.position.z - _tmp.z;
      if (dx * dx + dz * dz > 1e-7) {
        f.group.rotation.y = Math.atan2(dx, dz);
      }
      const swishFreq = (attractTimer > 0 && idx < 2) ? 9.5 : 5.2;
      f.tailPivot.rotation.y = Math.sin(elapsed * swishFreq + f.phase) * 0.38;
    });

    // 2. White Moon Bird idle perch vs graceful parabolic flight arc
    if (birdFlight.active) {
      birdFlight.t += dt / birdFlight.dur;
      const u = Math.min(1, birdFlight.t);
      const ease = u * u * (3 - 2 * u);
      _tmp.lerpVectors(birdFlight.from, birdFlight.to, ease);
      _tmp.y += Math.sin(u * Math.PI) * 2.15;
      bird.group.position.copy(_tmp);
      const dx = birdFlight.to.x - birdFlight.from.x;
      const dz = birdFlight.to.z - birdFlight.from.z;
      bird.group.rotation.y = Math.atan2(dx, dz);
      const flap = Math.sin(elapsed * 26.0) * 0.78;
      bird.wRPivot.rotation.set(0.08, 0, flap);
      bird.wLPivot.rotation.set(0.08, 0, -flap);
      bird.tailPivot.rotation.x = 0.08;
      if (u >= 1) {
        birdFlight.active = false;
        bird.group.position.copy(birdFlight.to);
        bird.wRPivot.rotation.set(0.12, -1.28, -0.78);
        bird.wLPivot.rotation.set(0.12, 1.28, 0.78);
      }
    } else {
      bird.wRPivot.rotation.set(0.12, -1.28, -0.78 + Math.sin(elapsed * 1.4) * 0.03);
      bird.wLPivot.rotation.set(0.12, 1.28, 0.78 - Math.sin(elapsed * 1.4) * 0.03);
      bird.tailPivot.rotation.x = Math.sin(elapsed * 2.2) * 0.08;
      bird.headPivot.rotation.y = Math.sin(elapsed * 0.9) * 0.32;
      bird.headPivot.rotation.z = Math.sin(elapsed * 1.35) * 0.10;
      bird.group.rotation.y = birdPerch === 0 ? 0.45 : -2.6;
    }

    // 3. Guiding Golden Firefly gentle orbit & hover
    _target.set(
      guideTarget.x + Math.sin(elapsed * 1.1) * 0.12,
      guideTarget.y + Math.sin(elapsed * 1.7) * 0.08,
      guideTarget.z + Math.cos(elapsed * 0.9) * 0.12
    );
    guideGroup.position.lerp(_target, 1 - Math.exp(-2.6 * dt));
    const pulse = 0.48 + 0.16 * Math.sin(elapsed * 3.2);
    guideHalo.scale.setScalar(pulse + 0.08);
    guideHaloMat.opacity = 0.48 + 0.14 * Math.sin(elapsed * 3.2);
    motes.forEach((m, i) => {
      const ud = m.userData;
      const a = elapsed * ud.speed + ud.angle;
      m.position.set(
        Math.cos(a) * ud.rad,
        Math.sin(elapsed * 2.3 + i) * 0.05,
        Math.sin(a) * ud.rad
      );
    });
  }

  return {
    update,
    setPreset,
    attractKoiToPondPoint,
    hopBird,
    setGuideTarget,
    getBirdPosition: () => bird.group.position.clone(),
    getGuidePosition: () => guideGroup.position.clone()
  };
}
