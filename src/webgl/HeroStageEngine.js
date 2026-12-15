import * as THREE from 'three';
import { BaseStageEngine } from './BaseStageEngine';
import { createProjectTexture, drawProjectCardOnCanvas } from '../utils/canvasTextures';

export const HERO_LAYOUTS = ['carousel', 'stack', 'orbital', 'flythrough'];

/**
 * Hero 3D Stage Engine
 * Renders 6 high-DPI project cards inside an obsidian fogged 3D stage with
 * 4 morphable spatial layouts (carousel, stack, orbital grid, flythrough),
 * glowing card bezels, orbital ring, damped mouse parallax, and two-pass GLSL FX.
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
    this.scene.background = new THREE.Color('#0E0E10');
    this.scene.fog = new THREE.Fog('#0E0E10', 10, 23);

    const w = this.container?.clientWidth || 800;
    this.camera.position.set(0, 0.1, w < 640 ? 10.6 : 8.5);

    const ambient = new THREE.AmbientLight('#ffffff', 0.9);
    this.scene.add(ambient);

    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);

    // Orbital torus ring
    const ringGeo = new THREE.TorusGeometry(5.1, 0.018, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#5B6BFF',
      transparent: true,
      opacity: 0.35,
    });
    this.ambientRing = new THREE.Mesh(ringGeo, ringMat);
    this.ambientRing.rotation.x = Math.PI * 0.44;
    this.stageGroup.add(this.ambientRing);

    const cardGeo = new THREE.PlaneGeometry(2.55, 1.6);
    const bezelGeo = new THREE.PlaneGeometry(2.68, 1.73);

    this.projects.forEach((project, idx) => {
      const texture = createProjectTexture(project);
      const cardMat = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.DoubleSide,
      });

      const bezelMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(project.accent || '#5B6BFF'),
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide,
      });

      const holder = new THREE.Group();
      const bezel = new THREE.Mesh(bezelGeo, bezelMat);
      bezel.position.z = -0.02;
      holder.add(bezel);

      const screen = new THREE.Mesh(cardGeo, cardMat);
      holder.add(screen);

      holder.userData = { index: idx };
      this.stageGroup.add(holder);
      this.cards.push(holder);
    });
  }

  resize() {
    super.resize();
    if (this.camera && this.container) {
      const w = this.container.clientWidth || 800;
      this.camera.position.z = w < 640 ? 10.6 : 8.5;
      this.camera.updateProjectionMatrix();
    }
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
    const targetRotY = this.pointer.x * 0.42;
    const targetRotX = this.pointer.y * 0.24 + 0.04;
    this.stageGroup.rotation.y += (targetRotY - this.stageGroup.rotation.y) * 0.065;
    this.stageGroup.rotation.x += (targetRotX - this.stageGroup.rotation.x) * 0.065;

    if (this.ambientRing) {
      this.ambientRing.rotation.z = elapsed * 0.1;
    }

    const lp = Math.min(1, delta * 5.2);

    this.cards.forEach((c, i) => {
      let tx = 0;
      let ty = 0;
      let tz = 0;
      let rx = 0;
      let ry = 0;
      let rz = 0;
      let sc = 1;

      if (this.layout === 'carousel') {
        const a = (i / count) * Math.PI * 2 + elapsed * 0.36;
        tx = Math.sin(a) * 3.7;
        ty = Math.sin(elapsed * 1.3 + i) * 0.26;
        tz = Math.cos(a) * 3.7;
        ry = a;
      } else if (this.layout === 'stack') {
        const ph = (elapsed * 0.16 + i / count) % 1;
        const arc = Math.sin(ph * Math.PI);
        tx = Math.sin(ph * Math.PI * 2) * 1.4;
        ty = (arc - 0.5) * 1.1;
        tz = (ph - 0.5) * 6.0;
        rx = (1 - arc) * 0.2;
        ry = Math.cos(ph * Math.PI * 2) * 0.24;
        sc = 0.78 + arc * 0.36;
      } else if (this.layout === 'orbital') {
        const col = i % 3;
        const row = Math.floor(i / 3);
        tx = (col - 1) * 3.05;
        ty = (0.5 - row) * 2.1 + Math.sin(elapsed * 1.5 + i) * 0.12;
        tz = Math.cos(elapsed + i) * 0.45;
        ry = (1 - col) * 0.16;
      } else if (this.layout === 'flythrough') {
        const pr = (elapsed * 0.28 + i / count) % 1;
        const sp = i * 1.05 + elapsed * 0.45;
        tx = Math.cos(sp) * 2.1;
        ty = Math.sin(sp) * 1.2;
        tz = -8.8 + pr * 14.2;
        sc = 0.45 + Math.sin(pr * Math.PI) * 0.7;
      }

      c.position.x += (tx - c.position.x) * lp;
      c.position.y += (ty - c.position.y) * lp;
      c.position.z += (tz - c.position.z) * lp;
      c.rotation.x += (rx - c.rotation.x) * lp;
      c.rotation.y += (ry - c.rotation.y) * lp;
      c.rotation.z += (rz - c.rotation.z) * lp;
      c.scale.setScalar(c.scale.x + (sc - c.scale.x) * lp);
    });
  }

  draw2DFallback(canvas) {
    if (!this.projects.length) return;
    const width = Math.max(this.container?.clientWidth || 800, 320);
    const height = Math.max(this.container?.clientHeight || 460, 260);
    drawProjectCardOnCanvas(canvas, this.projects[0], width, height);
  }
}
