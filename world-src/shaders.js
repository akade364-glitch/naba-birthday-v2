import * as THREE from 'three';

/**
 * Custom GLSL ES 3.00 ShaderMaterials (glslVersion unset so Three.js built-ins
 * and #include <tonemapping_fragment> / <colorspace_fragment> remain active).
 */

export function createSkyDomeMaterial(preset) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTime: { value: 0 },
      uZenith: { value: new THREE.Color(preset.skyZenith) },
      uMid: { value: new THREE.Color(preset.skyMid) },
      uHorizon: { value: new THREE.Color(preset.skyHorizon) },
      uMoonDir: { value: new THREE.Vector3(11, 22, -46).normalize() },
      uMoonTint: { value: new THREE.Color(preset.moonCore) }
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uMoonDir;
      uniform vec3 uMoonTint;
      varying vec3 vWorldDir;

      // Hash-based PRNG (zero sine-hash banding)
      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }

      float starLayer(vec3 d, float scale, float density) {
        vec3 p = d * scale;
        vec3 cell = floor(p);
        vec3 f = fract(p) - 0.5;
        float h = hash31(cell);
        if (h < density) return 0.0;
        vec3 jitter = vec3(hash31(cell + 1.7), hash31(cell + 5.3), hash31(cell + 9.1)) - 0.5;
        float dist = length(f - jitter * 0.52);
        float twinkle = 0.68 + 0.32 * sin(uTime * (1.2 + h * 2.4) + h * 40.0);
        return smoothstep(0.11, 0.015, dist) * twinkle * smoothstep(0.02, 0.24, d.y);
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
        float elev = clamp(d.y, 0.0, 1.0);

        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.28, elev));
        col = mix(col, uZenith, smoothstep(0.18, 0.85, elev));

        // Tight physically realistic lunar Mie halo (keeps night sky velvet-deep)
        float mu = max(dot(d, uMoonDir), 0.0);
        col += uMoonTint * (pow(mu, 28.0) * 0.032 + pow(mu, 180.0) * 0.16);

        // Subtle tilted celestial veil (Milky Way whisper)
        float bd = (d.x * 0.62 + d.y * 0.45 - d.z * 0.22 - 0.18) * 3.8;
        float band = exp(-(bd * bd));
        float shimmer = 0.5 + 0.5 * sin(d.x * 9.0 + d.z * 7.0);
        col += mix(uMid, uMoonTint, 0.35) * band * (0.012 + shimmer * 0.007) * smoothstep(0.04, 0.35, elev);

        // Three crisp twinkling star layers
        float s1 = starLayer(d, 72.0, 0.968);
        float s2 = starLayer(d, 138.0, 0.982) * 0.72;
        float s3 = starLayer(d, 205.0, 0.986) * 0.52;
        vec3 starCol = mix(vec3(1.0, 0.92, 0.80), vec3(0.92, 0.96, 1.0), h);
        col += starCol * (s1 + s2 + s3) * 1.95;

        // Ground-bounce darkening slightly below horizon
        if (d.y < 0.0) {
          col = mix(uHorizon * 0.45, uZenith * 0.35, smoothstep(0.0, -0.35, d.y));
        }

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

export function createCandleFlameMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uLit: { value: 1.0 },
      uSeed: { value: 0 },
      uWindLean: { value: 0.03 }
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uSeed;
      uniform float uWindLean;
      uniform float uLit;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float sway = sin(uTime * 8.5 + uSeed * 6.2831) * 0.008 + sin(uTime * 15.0 + uSeed * 11.0) * 0.004;
        float tip = smoothstep(0.0, 1.0, uv.y);
        pos.x += (sway + uWindLean) * tip;
        pos.z += cos(uTime * 7.2 + uSeed * 4.1) * 0.005 * tip;
        pos *= max(0.001, uLit);
        pos.y *= (0.94 + 0.08 * sin(uTime * 12.0 + uSeed * 9.0));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uLit;
      varying vec2 vUv;
      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        float y = vUv.y;
        float halfW = mix(0.95, 0.06, pow(clamp(y, 0.0, 1.0), 1.35)) * sqrt(max(0.0, 1.0 - pow(max(0.0, 0.25 - y), 2.0) * 4.0));
        float dist = abs(x) / max(0.04, halfW);
        float alpha = smoothstep(1.0, 0.15, dist) * smoothstep(0.0, 0.12, y) * smoothstep(1.0, 0.72, y);

        vec3 baseBlue = vec3(0.28, 0.56, 1.15);
        vec3 coreWhite = vec3(2.8, 2.35, 1.55);
        vec3 tipAmber = vec3(1.9, 0.72, 0.14);

        vec3 col = mix(baseBlue, coreWhite, smoothstep(0.04, 0.34, y));
        col = mix(col, tipAmber, smoothstep(0.45, 0.96, y));
        col *= mix(1.25, 0.75, smoothstep(0.0, 0.9, dist));

        gl_FragColor = vec4(col * alpha * uLit, alpha * uLit);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

export function createMistMaterial(preset) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(preset.mistColor) },
      uOpacity: { value: 0.22 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * vnoise(p);
          p *= 2.03;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        float n = fbm(uv * 3.8 + vec2(uTime * 0.035, -uTime * 0.02));
        float n2 = fbm(uv * 2.2 - vec2(uTime * 0.025, uTime * 0.018));
        float radial = smoothstep(0.52, 0.14, length(uv - 0.5));
        float alpha = smoothstep(0.32, 0.78, (n + n2) * 0.52) * radial * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

export function createPondWaterMaterial(preset) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(preset.pondDeep) },
      uReflect: { value: new THREE.Color(preset.pondReflect) },
      uRippleCenter: { value: new THREE.Vector2(0.5, 0.5) },
      uRippleTime: { value: -10.0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uReflect;
      uniform vec2 uRippleCenter;
      uniform float uRippleTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec2 c = vUv - 0.5;
        float r = length(c);
        float edgeAlpha = smoothstep(0.50, 0.41, r);

        // Ambient calm wave ripples
        float w1 = sin(vUv.x * 26.0 + uTime * 1.1) * cos(vUv.y * 22.0 - uTime * 0.85);
        float w2 = sin((vUv.x + vUv.y) * 34.0 - uTime * 1.45);
        float ripple = (w1 * 0.5 + w2 * 0.5) * 0.5 + 0.5;

        // Interactive tap ripple ring
        float age = max(0.0, uTime - uRippleTime);
        float tapDist = length(vUv - uRippleCenter);
        float ring = sin((tapDist - age * 0.38) * 58.0) * exp(-abs(tapDist - age * 0.38) * 18.0) * exp(-age * 1.2);

        vec3 N = normalize(vec3((w1 + ring * 2.6) * 0.055, 1.0, (w2 + ring * 2.6) * 0.055));
        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(max(0.0, 1.0 - max(dot(N, V), 0.0)), 3.2);

        // Soft silk moon reflection glint (strictly below UnrealBloomPass threshold)
        vec3 moonDir = normalize(vec3(0.32, 0.52, -0.82));
        vec3 H = normalize(moonDir + V);
        float glint = pow(max(dot(N, H), 0.0), 115.0) * (0.65 + 0.30 * ripple);

        vec3 col = mix(uDeep * 0.72, uReflect * 0.20, clamp(fresnel * 0.34 + 0.04, 0.0, 1.0));
        col += uReflect * (glint * 0.34 + max(0.0, ring) * 0.32);
        col = min(col, vec3(0.72));

        gl_FragColor = vec4(col, edgeAlpha * 0.56);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

export function createFireflyMaterial(preset, spriteTex) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(preset.fireflyColor) },
      uSprite: { value: spriteTex },
      uTouchPos: { value: new THREE.Vector3(0, 1.5, 4) },
      uTouchStrength: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
    },
    vertexShader: /* glsl */ `
      attribute float aPhase;
      attribute float aScale;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform vec3 uTouchPos;
      uniform float uTouchStrength;
      varying float vPulse;

      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.45 + aPhase * 6.2831) * 0.55;
        p.y += sin(uTime * 0.62 + aPhase * 11.4) * 0.34;
        p.z += cos(uTime * 0.38 + aPhase * 8.1) * 0.55;

        // Gentle swirl response toward user touch/pointer in 3D
        vec3 toTouch = uTouchPos - p;
        float dist = length(toTouch);
        float pull = smoothstep(3.6, 0.2, dist) * uTouchStrength;
        p += toTouch * pull * 0.32;

        vPulse = 0.25 + 0.75 * pow(max(0.0001, 0.5 + 0.5 * sin(uTime * (1.5 + aScale) + aPhase * 19.0)), 2.2);
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp((36.0 * aScale * uPixelRatio) / max(0.8, -mvPosition.z), 2.0, 26.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform sampler2D uSprite;
      varying float vPulse;
      void main() {
        vec4 s = texture2D(uSprite, gl_PointCoord);
        float a = s.a * vPulse;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor * (1.35 * s.rgb), a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}
