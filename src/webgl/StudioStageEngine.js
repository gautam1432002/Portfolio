import * as THREE from 'three';
import { BaseStageEngine } from './BaseStageEngine';
import { createProjectTexture, drawProjectCardOnCanvas } from '../utils/canvasTextures';

export const ASPECT_PRESETS = {
  '16:9': { w: 3.84, h: 2.16 },
  '4:5': { w: 2.32, h: 2.9 },
  '1:1': { w: 2.7, h: 2.7 },
  '9:16': { w: 1.76, h: 3.12 },
};

/**
 * Interactive 3-Column Project Studio WebGL Engine
 * Features:
 * - Drag-to-orbit inertia inspection
 * - Smooth aspect-ratio morphing (16:9, 4:5, 1:1, 9:16)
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
    this.projectTexture = null;

    this.showcaseGroup = null;
    this.cardMesh = null;
    this.frameMesh = null;
    this.backGrid = null;

    this.isDragging = false;
    this.lastPointer = { x: 0, y: 0 };
    this.orbit = { x: 0.08, y: -0.18 };
    this.targetOrbit = { x: 0.08, y: -0.18 };
    this.currentDim = { ...ASPECT_PRESETS[this.aspectRatio] };

    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerUp = this._handlePointerUp.bind(this);
  }

  setupScene() {
    this.camera.position.set(0, 0, 5.8);

    const ambient = new THREE.AmbientLight('#ffffff', 1.0);
    const dir = new THREE.DirectionalLight('#6366F1', 1.3);
    dir.position.set(3, 4, 5);
    this.scene.add(ambient, dir);

    this.showcaseGroup = new THREE.Group();
    this.scene.add(this.showcaseGroup);

    // Subtle spatial backdrop grid plane
    const gridHelper = new THREE.GridHelper(9, 18, '#6366F1', '#27272A');
    gridHelper.rotation.x = Math.PI / 2;
    gridHelper.position.z = -0.85;
    if (Array.isArray(gridHelper.material)) {
      gridHelper.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.25;
      });
    } else {
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = 0.25;
    }
    this.backGrid = gridHelper;
    this.showcaseGroup.add(this.backGrid);

    this.projectTexture = createProjectTexture(this.project);

    const cardGeo = new THREE.PlaneGeometry(1, 1);
    const cardMat = new THREE.MeshBasicMaterial({
      map: this.projectTexture,
      side: THREE.DoubleSide,
    });
    this.cardMesh = new THREE.Mesh(cardGeo, cardMat);
    this.cardMesh.scale.set(this.currentDim.w, this.currentDim.h, 1);
    this.showcaseGroup.add(this.cardMesh);

    // Crisp outer chassis frame
    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 0.06));
    const frameMat = new THREE.LineBasicMaterial({
      color: this.project?.accent || '#6366F1',
      transparent: true,
      opacity: 0.72,
    });
    this.frameMesh = new THREE.LineSegments(frameGeo, frameMat);
    this.frameMesh.scale.set(this.currentDim.w + 0.06, this.currentDim.h + 0.06, 1);
    this.frameMesh.position.z = -0.02;
    this.showcaseGroup.add(this.frameMesh);

    const canvas = this.renderer.domElement;
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
  }

  setProject(project) {
    this.project = project;
    if (!this.cardMesh) return;

    if (this.customTexture) {
      this.customTexture.dispose();
      this.customTexture = null;
    }

    if (this.projectTexture) {
      this.projectTexture.dispose();
    }

    this.projectTexture = createProjectTexture(project);
    this.cardMesh.material.map = this.projectTexture;
    this.cardMesh.material.needsUpdate = true;

    if (this.frameMesh) {
      this.frameMesh.material.color.set(project.accent || '#6366F1');
    }

    if (this.contextLost && this.fallbackCanvas) {
      this.draw2DFallback(this.fallbackCanvas);
    }
  }

  setAspectRatio(ratio) {
    if (ASPECT_PRESETS[ratio]) {
      this.aspectRatio = ratio;
    }
  }

  resetOrbit() {
    this.targetOrbit.x = 0.08;
    this.targetOrbit.y = -0.18;
  }

  setCustomImage(dataUrl) {
    if (!this.cardMesh || !dataUrl) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 1280;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Draw image preserving cover crop cleanly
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
      this.cardMesh.material.map = tex;
      this.cardMesh.material.needsUpdate = true;
    };
    img.src = dataUrl;
  }

  clearCustomImage() {
    if (!this.cardMesh) return;
    if (this.customTexture) {
      this.customTexture.dispose();
      this.customTexture = null;
    }
    if (this.projectTexture) {
      this.cardMesh.material.map = this.projectTexture;
      this.cardMesh.material.needsUpdate = true;
    }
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

    this.targetOrbit.y = THREE.MathUtils.clamp(this.targetOrbit.y + dx * 0.008, -1.15, 1.15);
    this.targetOrbit.x = THREE.MathUtils.clamp(this.targetOrbit.x + dy * 0.006, -0.65, 0.65);
  }

  _handlePointerUp() {
    this.isDragging = false;
    if (this.renderer?.domElement) {
      this.renderer.domElement.style.cursor = 'grab';
    }
  }

  updateScene(delta, elapsed) {
    if (!this.showcaseGroup || !this.cardMesh || !this.frameMesh) return;

    // Smooth aspect-ratio morphing
    const targetDim = ASPECT_PRESETS[this.aspectRatio] || ASPECT_PRESETS['16:9'];
    const morphRate = Math.min(1, delta * 8);
    this.currentDim.w += (targetDim.w - this.currentDim.w) * morphRate;
    this.currentDim.h += (targetDim.h - this.currentDim.h) * morphRate;

    this.cardMesh.scale.set(this.currentDim.w, this.currentDim.h, 1);
    this.frameMesh.scale.set(this.currentDim.w + 0.07, this.currentDim.h + 0.07, 1);

    // Gentle idle breathing if not dragging
    const idleY = this.isDragging ? 0 : Math.sin(elapsed * 0.85) * 0.14;
    const idleX = this.isDragging ? 0 : Math.cos(elapsed * 0.65) * 0.04;

    this.orbit.x += (this.targetOrbit.x + idleX - this.orbit.x) * 0.1;
    this.orbit.y += (this.targetOrbit.y + idleY - this.orbit.y) * 0.1;

    this.showcaseGroup.rotation.x = this.orbit.x;
    this.showcaseGroup.rotation.y = this.orbit.y;
    this.showcaseGroup.position.y = Math.sin(elapsed * 1.1) * 0.05;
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
    if (this.projectTexture) {
      this.projectTexture.dispose();
      this.projectTexture = null;
    }

    super.dispose();
  }
}
