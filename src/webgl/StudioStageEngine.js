import * as THREE from 'three';
import { BaseStageEngine } from './BaseStageEngine';
import { createProjectTexture, drawProjectCardOnCanvas } from '../utils/canvasTextures';

export const ASPECT_PRESETS = {
  '16:9': { ratio: 16 / 9, label: '16:9 Desktop' },
  '4:5': { ratio: 4 / 5, label: '4:5 Editorial' },
  '1:1': { ratio: 1, label: '1:1 Square' },
  '9:16': { ratio: 9 / 16, label: '9:16 Mobile' },
};

/**
 * Interactive 3-Column Project Studio WebGL Engine
 * Features:
 * - Metallic 3D Device Chassis + Accent Glow Rim + Dynamic PointLight
 * - Drag-to-orbit inertia inspection
 * - Responsive aspect-ratio camera framing (16:9, 4:5, 1:1, 9:16)
 * - Two-pass GLSL shaders (clean, flutedGlass, blueprint, hologram)
 * - Custom FileReader image texture preview swap
 * - PNG snapshot export & 4s WebM MediaRecorder capture
 */
export class StudioStageEngine extends BaseStageEngine {
  constructor(container, project, options = {}) {
    super(container, {
      ...options,
      initialShader: options.initialShader || 'clean',
      preserveDrawingBuffer: true,
    });

    this.project = project;
    this.aspectRatio = options.initialAspect || '16:9';
    this.customTexture = null;
    this.texCache = new Map();

    this.devGroup = null;
    this.screenMesh = null;
    this.rimMat = null;
    this.glowLight = null;

    this.isDragging = false;
    this.lastPointer = { x: 0, y: 0 };
    this.orbit = { x: 0.08, y: -0.18 };
    this.targetOrbit = { x: 0.08, y: -0.18 };

    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerUp = this._handlePointerUp.bind(this);
  }

  getTextureForProject(project) {
    if (!project) return null;
    if (!this.texCache.has(project.id)) {
      this.texCache.set(project.id, createProjectTexture(project));
    }
    return this.texCache.get(project.id);
  }

  setupScene() {
    this.scene.background = new THREE.Color('#0B0B0E');

    const ambient = new THREE.AmbientLight('#ffffff', 0.85);
    const dir = new THREE.DirectionalLight('#ffffff', 0.9);
    dir.position.set(4, 5, 6);
    this.scene.add(ambient, dir);

    const accentHex = this.project?.accent || '#5B6BFF';
    this.glowLight = new THREE.PointLight(new THREE.Color(accentHex), 2.1, 16);
    this.glowLight.position.set(-2, 1.5, 3);
    this.scene.add(this.glowLight);

    this.devGroup = new THREE.Group();
    this.scene.add(this.devGroup);

    // Metallic 3D Device Chassis
    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(4.26, 2.74, 0.16),
      new THREE.MeshStandardMaterial({
        color: 0x161722,
        metalness: 0.65,
        roughness: 0.28,
      })
    );
    this.devGroup.add(chassis);

    // Glowing Accent Rim
    this.rimMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex),
      transparent: true,
      opacity: 0.48,
    });
    const rim = new THREE.Mesh(new THREE.BoxGeometry(4.32, 2.8, 0.12), this.rimMat);
    rim.position.z = -0.02;
    this.devGroup.add(rim);

    // Display Screen Plane
    const tex = this.getTextureForProject(this.project);
    this.screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.06, 2.54),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    this.screenMesh.position.z = 0.085;
    this.devGroup.add(this.screenMesh);

    this.applyCameraFraming();

    const canvas = this.renderer.domElement;
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
  }

  applyCameraFraming() {
    if (!this.camera) return;
    const preset = ASPECT_PRESETS[this.aspectRatio] || ASPECT_PRESETS['16:9'];
    const asp = preset.ratio;
    this.camera.aspect = asp;
    this.camera.position.z = asp < 0.8 ? 8.6 : asp < 1.15 ? 6.8 : 5.7;
    this.camera.fov = asp < 0.8 ? 48 : 42;
    this.camera.updateProjectionMatrix();
  }

  resize() {
    super.resize();
    this.applyCameraFraming();
  }

  setProject(project) {
    this.project = project;
    if (!this.screenMesh || !project) return;

    if (this.customTexture) {
      this.customTexture.dispose();
      this.customTexture = null;
    }

    const tex = this.getTextureForProject(project);
    this.screenMesh.material.map = tex;
    this.screenMesh.material.needsUpdate = true;

    const accentHex = project.accent || '#5B6BFF';
    if (this.rimMat) this.rimMat.color.set(accentHex);
    if (this.glowLight) this.glowLight.color.set(accentHex);

    this.targetOrbit.y = -0.18;

    if (this.contextLost && this.fallbackCanvas) {
      this.draw2DFallback(this.fallbackCanvas);
    }
  }

  setAspectRatio(ratio) {
    if (ASPECT_PRESETS[ratio]) {
      this.aspectRatio = ratio;
      this.applyCameraFraming();
      // Trigger resize after frame CSS transition settles
      window.setTimeout(() => this.resize(), 60);
      window.setTimeout(() => this.resize(), 520);
    }
  }

  resetOrbit() {
    this.targetOrbit.x = 0.08;
    this.targetOrbit.y = -0.18;
  }

  setCustomImage(dataUrl) {
    if (!this.screenMesh || !dataUrl) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 960;
      canvas.height = 600;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (canvas.width - dw) / 2;
      const dy = (canvas.height - dh) / 2;

      ctx.fillStyle = '#0B0B0E';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, dx, dy, dw, dh);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;

      if (this.customTexture) this.customTexture.dispose();
      this.customTexture = tex;
      this.screenMesh.material.map = tex;
      this.screenMesh.material.needsUpdate = true;
    };
    img.src = dataUrl;
  }

  clearCustomImage() {
    if (!this.screenMesh) return;
    if (this.customTexture) {
      this.customTexture.dispose();
      this.customTexture = null;
    }
    this.screenMesh.material.map = this.getTextureForProject(this.project);
    this.screenMesh.material.needsUpdate = true;
  }

  captureSnapshot() {
    if (!this.renderer) return null;
    this.renderOnce();
    return this.renderer.domElement.toDataURL('image/png');
  }

  async recordWebMLoop(durationMs = 4000) {
    if (!this.renderer || typeof MediaRecorder === 'undefined') {
      throw new Error('MediaRecorder is unavailable in this browser.');
    }

    const canvas = this.renderer.domElement;
    if (typeof canvas.captureStream !== 'function') {
      throw new Error('canvas.captureStream is unavailable in this browser.');
    }

    const stream = canvas.captureStream(30);
    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm';

    const chunks = [];
    const recorder = new MediaRecorder(stream, { mimeType });

    return new Promise((resolve, reject) => {
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      recorder.onerror = (err) => reject(err);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        resolve(blob);
      };

      recorder.start();
      window.setTimeout(() => {
        if (recorder.state !== 'inactive') {
          recorder.stop();
        }
      }, durationMs);
    });
  }

  _handlePointerDown(e) {
    this.isDragging = true;
    this.lastPointer = { x: e.clientX, y: e.clientY };
    if (this.renderer?.domElement) {
      this.renderer.domElement.style.cursor = 'grabbing';
    }
  }

  _handlePointerMove(e) {
    if (!this.isDragging) return;
    const dx = e.clientX - this.lastPointer.x;
    const dy = e.clientY - this.lastPointer.y;
    this.lastPointer = { x: e.clientX, y: e.clientY };

    this.targetOrbit.y = THREE.MathUtils.clamp(this.targetOrbit.y + dx * 0.008, -1.1, 1.1);
    this.targetOrbit.x = THREE.MathUtils.clamp(this.targetOrbit.x + dy * 0.008, -0.65, 0.65);
  }

  _handlePointerUp() {
    this.isDragging = false;
    if (this.renderer?.domElement) {
      this.renderer.domElement.style.cursor = 'grab';
    }
  }

  updateScene(delta, elapsed) {
    if (!this.devGroup) return;

    this.orbit.x += (this.targetOrbit.x - this.orbit.x) * 0.085;
    this.orbit.y += (this.targetOrbit.y - this.orbit.y) * 0.085;

    this.devGroup.position.y = Math.sin(elapsed * 1.4) * 0.07;
    this.devGroup.rotation.y = this.orbit.y + (this.isDragging ? 0 : Math.sin(elapsed * 0.7) * 0.07);
    this.devGroup.rotation.x = this.orbit.x;
  }

  draw2DFallback(canvas) {
    if (!this.project) return;
    const width = Math.max(this.container?.clientWidth || 720, 320);
    const height = Math.max(this.container?.clientHeight || 440, 260);
    drawProjectCardOnCanvas(canvas, this.project, width, height);
  }

  dispose() {
    if (this.renderer?.domElement) {
      this.renderer.domElement.removeEventListener('pointerdown', this._onPointerDown);
    }
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);

    if (this.customTexture) {
      this.customTexture.dispose();
      this.customTexture = null;
    }
    this.texCache.forEach((t) => t.dispose());
    this.texCache.clear();

    super.dispose();
  }
}
