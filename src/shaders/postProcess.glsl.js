/**
 * Two-pass WebGLRenderTarget post-processing GLSL shaders.
 * Modes:
 *  0 -> clean
 *  1 -> flutedGlass (cylindrical vertical refraction + RGB split)
 *  2 -> chromatic (radial chromatic aberration + optical vignette)
 *  3 -> scanlines (CRT scanlines + subtle shimmer)
 *  4 -> blueprint (Sobel edge detection + technical grid)
 *  5 -> hologram (interference scan sweep + cyan/indigo holographic emission)
 */

export const SHADER_MODES = {
  clean: 0,
  flutedGlass: 1,
  chromatic: 2,
  scanlines: 3,
  blueprint: 4,
  hologram: 5,
};

export const postProcessVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const postProcessFragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D tDiffuse;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform int uShaderMode;
  uniform float uIntensity;

  varying vec2 vUv;

  float luma(vec3 c) {
    return dot(c, vec3(0.299, 0.587, 0.114));
  }

  void main() {
    vec2 uv = vUv;

    // 0: Clean pass-through
    if (uShaderMode == 0) {
      gl_FragColor = texture2D(tDiffuse, uv);
      return;
    }

    // 1: Fluted Glass (cylindrical vertical refraction + RGB split)
    if (uShaderMode == 1) {
      float flutes = 28.0;
      float phase = uv.x * flutes + uPointer.x * 0.65;
      float fluteLocal = fract(phase) * 2.0 - 1.0; // -1..1 across each rib
      float cylinderNormal = fluteLocal * sqrt(max(0.0, 1.0 - fluteLocal * fluteLocal * 0.45));

      vec2 refractedUv = uv;
      refractedUv.x += cylinderNormal * 0.015 * uIntensity;
      refractedUv.y += sin(uv.y * 8.0 + uTime * 0.7) * 0.0012 * uIntensity;

      float rgbSplit = (0.0045 + abs(cylinderNormal) * 0.004) * uIntensity;
      float r = texture2D(tDiffuse, clamp(refractedUv + vec2(rgbSplit, 0.0), 0.0, 1.0)).r;
      float g = texture2D(tDiffuse, clamp(refractedUv, 0.0, 1.0)).g;
      float b = texture2D(tDiffuse, clamp(refractedUv - vec2(rgbSplit, 0.0), 0.0, 1.0)).b;
      float a = texture2D(tDiffuse, clamp(refractedUv, 0.0, 1.0)).a;

      // Specular glass ridge highlight
      float ridge = pow(max(0.0, 1.0 - abs(fluteLocal)), 5.0) * 0.09 * uIntensity;
      vec3 col = vec3(r, g, b) + vec3(ridge);
      gl_FragColor = vec4(col, a);
      return;
    }

    // 2: Chromatic (radial lens dispersion + crisp vignette)
    if (uShaderMode == 2) {
      vec2 center = vec2(0.5) + uPointer * 0.06;
      vec2 dir = uv - center;
      float dist = length(dir);
      vec2 offset = dir * (0.022 * dist + 0.004) * uIntensity;

      float r = texture2D(tDiffuse, clamp(uv + offset, 0.0, 1.0)).r;
      float g = texture2D(tDiffuse, clamp(uv, 0.0, 1.0)).g;
      float b = texture2D(tDiffuse, clamp(uv - offset, 0.0, 1.0)).b;
      float a = texture2D(tDiffuse, clamp(uv, 0.0, 1.0)).a;

      float vig = 1.0 - smoothstep(0.45, 0.95, dist) * 0.16;
      gl_FragColor = vec4(vec3(r, g, b) * vig, a);
      return;
    }

    // 3: Scanlines (editorial CRT phosphor sweep)
    if (uShaderMode == 3) {
      vec4 base = texture2D(tDiffuse, uv);
      float line = sin(uv.y * uResolution.y * 1.15) * 0.5 + 0.5;
      float scanMask = mix(0.84, 1.05, line);
      float sweep = smoothstep(0.0, 0.18, 0.18 - abs(fract(uv.y - uTime * 0.14) - 0.5));

      float shift = 0.0022 * uIntensity;
      float r = texture2D(tDiffuse, clamp(uv + vec2(shift, 0.0), 0.0, 1.0)).r;
      float b = texture2D(tDiffuse, clamp(uv - vec2(shift, 0.0), 0.0, 1.0)).b;

      vec3 col = vec3(r, base.g, b) * scanMask + vec3(0.06, 0.07, 0.14) * sweep * uIntensity;
      gl_FragColor = vec4(col, base.a);
      return;
    }

    // 4: Blueprint (Sobel edge detection + architectural grid)
    if (uShaderMode == 4) {
      vec2 texel = 1.35 / max(uResolution, vec2(1.0));
      float tl = luma(texture2D(tDiffuse, uv + vec2(-texel.x, texel.y)).rgb);
      float tc = luma(texture2D(tDiffuse, uv + vec2(0.0, texel.y)).rgb);
      float tr = luma(texture2D(tDiffuse, uv + vec2(texel.x, texel.y)).rgb);
      float ml = luma(texture2D(tDiffuse, uv + vec2(-texel.x, 0.0)).rgb);
      float mr = luma(texture2D(tDiffuse, uv + vec2(texel.x, 0.0)).rgb);
      float bl = luma(texture2D(tDiffuse, uv + vec2(-texel.x, -texel.y)).rgb);
      float bc = luma(texture2D(tDiffuse, uv + vec2(0.0, -texel.y)).rgb);
      float br = luma(texture2D(tDiffuse, uv + vec2(texel.x, -texel.y)).rgb);

      float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
      float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
      float edge = clamp(length(vec2(gx, gy)) * 2.2, 0.0, 1.0);

      vec2 gridUv = uv * (uResolution / 36.0);
      vec2 gridDist = abs(fract(gridUv - 0.5) - 0.5) / fwidth(gridUv);
      float gridLine = 1.0 - min(min(gridDist.x, gridDist.y), 1.0);

      vec3 baseBg = vec3(0.035, 0.055, 0.14);
      vec3 lineColor = vec3(0.39, 0.45, 0.98);
      vec3 edgeColor = vec3(0.35, 0.85, 1.0);

      vec3 col = baseBg + lineColor * gridLine * 0.22 + edgeColor * edge * 0.95;
      gl_FragColor = vec4(col, 1.0);
      return;
    }

    // 5: Hologram (interference wave + electric cyan/indigo shimmer)
    vec2 holoUv = uv;
    float glitchBand = sin(uv.y * 42.0 + uTime * 5.0) * 0.0025 * uIntensity;
    holoUv.x += glitchBand * step(0.86, sin(uv.y * 9.0 - uTime * 2.2));

    vec4 src = texture2D(tDiffuse, clamp(holoUv, 0.0, 1.0));
    float lum = luma(src.rgb);
    float scan = sin(uv.y * uResolution.y * 0.65 - uTime * 8.0) * 0.5 + 0.5;
    float sweep = smoothstep(0.0, 0.12, 0.12 - abs(fract(uv.y - uTime * 0.25) - 0.5));

    vec3 holoTint = mix(vec3(0.18, 0.26, 0.82), vec3(0.22, 0.94, 0.82), lum);
    vec3 col = holoTint * (0.35 + lum * 1.15) * mix(0.78, 1.12, scan) + vec3(0.35, 0.78, 1.0) * sweep * 0.35;
    gl_FragColor = vec4(col, src.a);
  }
`;
