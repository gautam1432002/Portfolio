import * as THREE from 'three';
import {
  SHADER_MODES,
  postProcessFragmentShader,
  postProcessVertexShader,
} from '../shaders/postProcess.glsl';

/**
 * Shared Three.js Stage Base Controller.
 * Implements strict WebGL lifecycle:
 * - init(), resize(), pause(), resume(), dispose()
 * - Two-pass WebGLRenderTarget post-processing pipeline
 * - IntersectionObserver auto-pause when off-screen
 * - DevicePixelRatio capping (max 2.0 desktop, 1.5 mobile)
 * - Graceful HTML5 2D Canvas fallback on webglcontextlost
 */
export class BaseStageEngine {
  constructor(container, options = {}) {
    this.container = container;
    this.options = options;

    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.renderTarget = null;
    this.postScene = null;
    this.postCamera = null;
    this.postMaterial = null;
    this.postQuad = null;

    this.rafId = null;
    this.isPaused = false;
    this.isVisible = true;
    this.isDisposed = false;
    this.contextLost = false;

    this.clock = new THREE.Clock();
    this.elapsedTime = 0;
    this.shaderMode = options.initialShader || 'clean';

    this.pointer = new THREE.Vector2(0, 0);
    this.targetPointer = new THREE.Vector2(0, 0);

    this.resizeObserver = null;
    this.intersectionObserver = null;
    this.fallbackCanvas = null;

    this._onContextLost = this._handleContextLost.bind(this);
    this._onContextRestored = this._handleContextRestored.bind(this);
    this._tick = this._loop.bind(this);
  }

  getClampedDPR() {
    const raw = window.devicePixelRatio || 1;
    const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
    return Math.min(raw, maxDpr);
  }

  init() {
    if (!this.container || this.isDisposed) return false;

    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    const dpr = this.getClampedDPR();

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: Boolean(this.options.preserveDrawingBuffer),
      });
    } catch {
      this.activate2DFallback();
      return false;
    }

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    const canvas = this.renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.addEventListener('webglcontextlost', this._onContextLost, false);
    canvas.addEventListener('webglcontextrestored', this._onContextRestored, false);

    this.container.innerHTML = '';
    this.container.appendChild(canvas);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 7.2);

    // Offscreen render target + post-process quad
    this.renderTarget = new THREE.WebGLRenderTarget(
      Math.max(1, Math.floor(width * dpr)),
      Math.max(1, Math.floor(height * dpr)),
      {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
      }
    );

    this.postScene = new THREE.Scene();
    this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.postMaterial = new THREE.ShaderMaterial({
      vertexShader: postProcessVertexShader,
      fragmentShader: postProcessFragmentShader,
      transparent: true,
      uniforms: {
        tDiffuse: { value: this.renderTarget.texture },
        uResolution: { value: new THREE.Vector2(width * dpr, height * dpr) },
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uShaderMode: { value: SHADER_MODES[this.shaderMode] ?? 0 },
        uIntensity: { value: 1.0 },
      },
    });

    this.postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMaterial);
    this.postScene.add(this.postQuad);

    this.setupScene();
    this._bindObservers();
    this.resume();
    return true;
  }

  /**
   * Subclasses override to populate scene meshes and lights.
   */
  setupScene() {}

  /**
   * Subclasses override for per-frame updates.
   */
  updateScene() {}

  /**
   * Subclasses override to draw a 2D fallback when WebGL context is unavailable/lost.
   */
  draw2DFallback() {}

  setShader(mode) {
    this.shaderMode = mode;
    if (this.postMaterial) {
      this.postMaterial.uniforms.uShaderMode.value = SHADER_MODES[mode] ?? 0;
    }
  }

  setPointer(nx, ny) {
    this.targetPointer.set(nx, ny);
  }

  resize() {
    if (!this.container || !this.renderer || !this.camera || this.contextLost) return;

    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    const dpr = this.getClampedDPR();

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);

    if (this.renderTarget) {
      this.renderTarget.setSize(
        Math.max(1, Math.floor(width * dpr)),
        Math.max(1, Math.floor(height * dpr))
      );
    }

    if (this.postMaterial) {
      this.postMaterial.uniforms.uResolution.value.set(width * dpr, height * dpr);
    }
  }

  pause() {
    this.isPaused = true;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  resume() {
    if (this.isDisposed || this.contextLost) return;
    if (!this.isVisible) return;
    if (this.rafId !== null) return;
    this.isPaused = false;
    this.clock.getDelta();
    this.rafId = window.requestAnimationFrame(this._tick);
  }

  renderOnce() {
    if (!this.renderer || !this.scene || !this.camera || this.contextLost) return;

    const useDirect = this.shaderMode === 'clean' && this.options.directCleanPass;
    if (useDirect) {
      this.renderer.setRenderTarget(null);
      this.renderer.render(this.scene, this.camera);
    } else {
      this.renderer.setRenderTarget(this.renderTarget);
      this.renderer.clear();
      this.renderer.render(this.scene, this.camera);

      this.renderer.setRenderTarget(null);
      this.renderer.render(this.postScene, this.postCamera);
    }
  }

  _loop() {
    if (this.isPaused || this.isDisposed || !this.isVisible || this.contextLost) {
      this.rafId = null;
      return;
    }

    const delta = Math.min(this.clock.getDelta(), 0.05);
    this.elapsedTime += delta;

    this.pointer.lerp(this.targetPointer, 0.08);
    if (this.postMaterial) {
      this.postMaterial.uniforms.uTime.value = this.elapsedTime;
      this.postMaterial.uniforms.uPointer.value.copy(this.pointer);
    }

    this.updateScene(delta, this.elapsedTime);
    this.renderOnce();

    this.rafId = window.requestAnimationFrame(this._tick);
  }

  _bindObservers() {
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.container);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          this.isVisible = entry.isIntersecting;
          if (this.isVisible) {
            this.resume();
          } else {
            this.pause();
          }
        },
        { threshold: 0.02 }
      );
      this.intersectionObserver.observe(this.container);
    }
  }

  _handleContextLost(event) {
    event.preventDefault();
    this.contextLost = true;
    this.pause();
    this.activate2DFallback();
    if (this.options.onContextLost) this.options.onContextLost();
  }

  _handleContextRestored() {
    this.contextLost = false;
    if (this.fallbackCanvas && this.fallbackCanvas.parentNode) {
      this.fallbackCanvas.parentNode.removeChild(this.fallbackCanvas);
      this.fallbackCanvas = null;
    }
    this.resize();
    this.resume();
  }

  activate2DFallback() {
    if (!this.container) return;
    if (!this.fallbackCanvas) {
      this.fallbackCanvas = document.createElement('canvas');
      this.fallbackCanvas.style.width = '100%';
      this.fallbackCanvas.style.height = '100%';
      this.fallbackCanvas.style.display = 'block';
    }
    this.container.innerHTML = '';
    this.container.appendChild(this.fallbackCanvas);
    this.draw2DFallback(this.fallbackCanvas);
  }

  dispose() {
    this.isDisposed = true;
    this.pause();

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = null;
    }

    if (this.renderer) {
      const canvas = this.renderer.domElement;
      canvas.removeEventListener('webglcontextlost', this._onContextLost);
      canvas.removeEventListener('webglcontextrestored', this._onContextRestored);
    }

    if (this.scene) {
      this.scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
    }

    if (this.postQuad?.geometry) this.postQuad.geometry.dispose();
    if (this.postMaterial) this.postMaterial.dispose();
    if (this.renderTarget) this.renderTarget.dispose();
    if (this.renderer) this.renderer.dispose();

    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.renderTarget = null;
    this.postScene = null;
    this.postMaterial = null;
    this.postQuad = null;
  }
}
