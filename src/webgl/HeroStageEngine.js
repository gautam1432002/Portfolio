import * as THREE from 'three';
import { BaseStageEngine } from './BaseStageEngine';
import { createProjectTexture, drawProjectCardOnCanvas } from '../utils/canvasTextures';

export const HERO_LAYOUTS = ['carousel', 'stack', 'orbital', 'flythrough'];

/**
 * Hero 3D Stage Engine
 * Renders morphable 3D project cards with damped mouse parallax and two-pass GLSL post-processing.
 */
export class HeroStageEngine extends BaseStageEngine {
  constructor(container, projects = [], options = {}) {
    super(container, { ...options, initialShader: options.initialShader || 'clean' });
    this.projects = projects;
    this.layout = options.initialLayout || 'carousel';
    this.cards = [];
    this.stageGroup = null;
    this.ambientRing = null;
  }

  setupScene() {
    this.camera.position.set(0, 0.1, 7.6);

    const ambient = new THREE.AmbientLight('#ffffff', 0.9);
    const keyLight = new THREE.DirectionalLight('#6366F1', 1.1);
    keyLight.position.set(4, 5, 6);
    this.scene.add(ambient, keyLight);

    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);

    // Subtle geometric orbital ring for spatial depth
    const ringGeo = new THREE.TorusGeometry(3.55, 0.012, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#6366F1',
      transparent: true,
      opacity: 0.22,
    });
    this.ambientRing = new THREE.Mesh(ringGeo, ringMat);
    this.ambientRing.rotation.x = Math.PI * 0.42;
    this.stageGroup.add(this.ambientRing);

    const cardGeo = new THREE.PlaneGeometry(2.85, 1.78, 1, 1);
    const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.89, 1.82, 0.02));

    this.projects.forEach((project, idx) => {
      const texture = createProjectTexture(project);
      const cardMat = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.DoubleSide,
      });

      const group = new THREE.Group();
      const mesh = new THREE.Mesh(cardGeo, cardMat);
      group.add(mesh);

      const borderMat = new THREE.LineBasicMaterial({
        color: project.accent || '#6366F1',
        transparent: true,
        opacity: 0.5,
      });
      const border = new THREE.LineSegments(borderGeo, borderMat);
      border.position.z = -0.01;
      group.add(border);

      group.userData = {
        index: idx,
        targetPos: new THREE.Vector3(),
        targetRot: new THREE.Euler(),
        targetScale: 1,
      };

      this.stageGroup.add(group);
      this.cards.push(group);
    });
  }

  setLayout(layout) {
    if (HERO_LAYOUTS.includes(layout)) {
      this.layout = layout;
    }
  }

  updateScene(delta, elapsed) {
    if (!this.stageGroup) return;

    const count = this.cards.length || 1;

    // Damped mouse parallax on the stage rig
    const targetRotY = this.pointer.x * 0.24;
    const targetRotX = -this.pointer.y * 0.16;
    this.stageGroup.rotation.y += (targetRotY - this.stageGroup.rotation.y) * 0.08;
    this.stageGroup.rotation.x += (targetRotX - this.stageGroup.rotation.x) * 0.08;

    if (this.ambientRing) {
      this.ambientRing.rotation.z = elapsed * 0.12;
      this.ambientRing.scale.setScalar(
        this.layout === 'flythrough' ? 1.18 : 1.0
      );
    }

    const lerpSpeed = Math.min(1, delta * 5.2);

    this.cards.forEach((card, i) => {
      const { targetPos, targetRot } = card.userData;
      let targetScale = 1;

      if (this.layout === 'carousel') {
        const angle = (i / count) * Math.PI * 2 + elapsed * 0.26;
        const radiusX = 2.65;
        const radiusZ = 1.65;
        targetPos.set(
          Math.sin(angle) * radiusX,
          Math.sin(elapsed * 0.9 + i * 1.4) * 0.16,
          Math.cos(angle) * radiusZ - 0.35
        );
        targetRot.set(0, Math.sin(angle) * 0.34, 0);
        targetScale = THREE.MathUtils.mapLinear(targetPos.z, -2, 1.3, 0.78, 1.06);
      } else if (this.layout === 'stack') {
        const centered = i - (count - 1) / 2;
        const wave = Math.sin(elapsed * 1.15 + i * 0.7) * 0.08;
        targetPos.set(centered * 0.92, -centered * 0.22 + wave, -Math.abs(centered) * 0.75 + 0.5);
        targetRot.set(0.06, -0.28 + centered * 0.05, centered * -0.025);
        targetScale = 1.04 - Math.abs(centered) * 0.08;
      } else if (this.layout === 'orbital') {
        const col = i % 2 === 0 ? -1 : 1;
        const row = i < 2 ? 1 : -1;
        targetPos.set(
          col * 1.62 + Math.sin(elapsed * 0.7 + i) * 0.08,
          row * 1.06 + Math.cos(elapsed * 0.8 + i) * 0.08,
          Math.sin(elapsed * 0.9 + i * 1.5) * 0.35
        );
        targetRot.set(row * 0.08, -col * 0.16, 0);
        targetScale = 0.88;
      } else if (this.layout === 'flythrough') {
        const span = 8.4;
        const rawZ = ((i / count) * span + elapsed * 1.15) % span;
        const z = rawZ - 5.4; // -5.4 to +3.0
        const side = i % 2 === 0 ? -1 : 1;
        targetPos.set(
          side * (1.28 + Math.sin(i * 1.9) * 0.35),
          (i % 3 - 1) * 0.45 + Math.sin(elapsed + i) * 0.12,
          z
        );
        targetRot.set(0, -side * 0.24, side * 0.03);
        targetScale = THREE.MathUtils.clamp(THREE.MathUtils.mapLinear(z, -5.4, 2.5, 0.55, 1.08), 0.55, 1.1);
      }

      card.position.lerp(targetPos, lerpSpeed);
      card.rotation.x += (targetRot.x - card.rotation.x) * lerpSpeed;
      card.rotation.y += (targetRot.y - card.rotation.y) * lerpSpeed;
      card.rotation.z += (targetRot.z - card.rotation.z) * lerpSpeed;
      const nextScale = card.scale.x + (targetScale - card.scale.x) * lerpSpeed;
      card.scale.setScalar(nextScale);
    });
  }

  draw2DFallback(canvas) {
    if (!this.projects.length) return;
    const width = Math.max(this.container?.clientWidth || 800, 320);
    const height = Math.max(this.container?.clientHeight || 480, 260);
    drawProjectCardOnCanvas(canvas, this.projects[0], width, height);
  }
}
