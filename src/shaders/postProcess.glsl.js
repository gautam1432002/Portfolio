/**
 * Two-pass WebGLRenderTarget post-processing GLSL shaders.
 * Modes:
 *  0 -> clean
 *  1 -> flutedGlass (cylindrical vertical refraction + RGB split + ridge highlight)
 *  2 -> chromatic (radial optical RGB dispersion)
 *  3 -> scanlines (animated CRT scanline sweep)
 *  4 -> blueprint (luma-mapped architectural cyan + grid overlay)
 *  5 -> hologram (interference scan wave + cyan/indigo holographic emission)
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

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv;
    vec4 base = texture2D(tDiffuse, uv);
    vec3 col = base.rgb;

    if (uShaderMode == 1) {
      // Fluted Glass (cylindrical ribs + RGB split + subtle ridge highlight)
      float ribs = 24.0;
      float phase = fract(uv.x * ribs + uPointer.x * 0.25);
      float disp = sin(phase * 6.2831853) * 0.015 * uIntensity;
      float rgbShift = 0.004 * uIntensity;

      col.r = texture2D(tDiffuse, vec2(clamp(uv.x + disp + rgbShift, 0.002, 0.998), uv.y)).r;
      col.g = texture2D(tDiffuse, vec2(clamp(uv.x + disp, 0.002, 0.998), uv.y)).g;
      col.b = texture2D(tDiffuse, vec2(clamp(uv.x + disp - rgbShift, 0.002, 0.998), uv.y)).b;
      col += pow(abs(cos(phase * 3.1415926)), 7.0) * 0.08 * uIntensity;
    } else if (uShaderMode == 2) {
      // Chromatic radial dispersion
      vec2 center = vec2(0.5) + uPointer * 0.04;
      vec2 off = (uv - center) * 0.018 * uIntensity;
      col.r = texture2D(tDiffuse, clamp(uv + off, 0.002, 0.998)).r;
      col.b = texture2D(tDiffuse, clamp(uv - off, 0.002, 0.998)).b;
    } else if (uShaderMode == 3) {
      // Scanlines
      float s = sin(uv.y * uResolution.y * 0.85 + uTime * 3.5) * 0.5 + 0.5;
      col *= (0.80 + 0.20 * s);
    } else if (uShaderMode == 4) {
      // Blueprint
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      vec2 g = abs(fract(uv * vec2(22.0, 14.0)) - 0.5);
      float gl = smoothstep(0.47, 0.495, max(g.x, g.y));
      col = mix(vec3(0.03, 0.07, 0.18), vec3(0.14, 0.82, 0.95), smoothstep(0.08, 0.85, lum)) + vec3(0.2, 0.65, 1.0) * gl * 0.25;
    } else if (uShaderMode == 5) {
      // Hologram
      float sw = sin(uv.y * 130.0 - uTime * 6.0) * 0.5 + 0.5;
      float lum = dot(col, vec3(0.3, 0.59, 0.11));
      vec3 h = mix(vec3(0.05, 0.05, 0.16), vec3(0.16, 0.90, 0.96), lum) + vec3(0.35, 0.42, 1.0) * sw * 0.18;
      col = mix(col * 0.55, h, 0.72);
    }

    // Subtle film micro-grain for clean/styled depth
    if (uShaderMode != 0) {
      col += (hash(uv * uResolution + fract(uTime * 11.3) * 40.0) - 0.5) * 0.025;
    }

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;
