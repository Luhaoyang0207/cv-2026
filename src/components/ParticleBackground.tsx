import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { getParticleConfig } from '../lib/particleSystem';

export interface ParticleBackgroundProps {
  reducedMotion: boolean;
}

const BASE_PARTICLE_COLOR = new THREE.Color(0x001f3f);
const INTERACTION_COLOR = new THREE.Color('#ccff00');
const ENERGY_LINE_COLOR = 0x88aaff;
const PARTICLE_RANGE = 100;
const INTERACTION_RADIUS = 20;

function webglIsAvailable() {
  if (!('WebGLRenderingContext' in window || 'WebGL2RenderingContext' in window)) {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function randomInRange(range: number) {
  return (Math.random() - 0.5) * range * 2;
}

export function ParticleBackground({ reducedMotion }: ParticleBackgroundProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) {
      return;
    }

    const config = getParticleConfig(window.innerWidth, reducedMotion, webglIsAvailable());
    if (config.quality === 'off') {
      return;
    }

    let animationFrame = 0;
    let renderer: THREE.WebGLRenderer | undefined;
    let composer: EffectComposer | undefined;
    let particleGeometry: THREE.BufferGeometry | undefined;
    let particleMaterial: THREE.PointsMaterial | undefined;
    const lineGeometries: LineGeometry[] = [];
    const lineMaterials: LineMaterial[] = [];
    const lines: Line2[] = [];

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      const canvas = renderer.domElement;
      canvas.className = 'particle-background-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.pointerEvents = 'none';
      layer.append(canvas);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 400);
      camera.position.z = 120;

      particleGeometry = new THREE.BufferGeometry();
      const positions = new Float32Array(config.particles * 3);
      const originalPositions = new Float32Array(config.particles * 3);
      const colors = new Float32Array(config.particles * 3);

      for (let index = 0; index < config.particles; index += 1) {
        const offset = index * 3;
        positions[offset] = randomInRange(PARTICLE_RANGE);
        positions[offset + 1] = randomInRange(PARTICLE_RANGE);
        positions[offset + 2] = randomInRange(PARTICLE_RANGE);
        originalPositions[offset] = positions[offset];
        originalPositions[offset + 1] = positions[offset + 1];
        originalPositions[offset + 2] = positions[offset + 2];
        colors[offset] = BASE_PARTICLE_COLOR.r;
        colors[offset + 1] = BASE_PARTICLE_COLOR.g;
        colors[offset + 2] = BASE_PARTICLE_COLOR.b;
      }

      particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      particleMaterial = new THREE.PointsMaterial({
        color: 0x001f3f,
        size: 0.5,
        opacity: 0.2,
        transparent: true,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      scene.add(new THREE.Points(particleGeometry, particleMaterial));

      for (let index = 0; index < config.lines; index += 1) {
        const geometry = new LineGeometry();
        geometry.setPositions([
          randomInRange(150),
          randomInRange(100),
          randomInRange(160),
          randomInRange(150),
          randomInRange(100),
          randomInRange(160),
        ]);
        const material = new LineMaterial({
          color: ENERGY_LINE_COLOR,
          linewidth: 0.7,
          transparent: true,
          opacity: 0.08,
          dashed: true,
          dashSize: 1.5,
          gapSize: 2.5,
          depthWrite: false,
        });
        const line = new Line2(geometry, material);
        line.computeLineDistances();
        scene.add(line);
        lineGeometries.push(geometry);
        lineMaterials.push(material);
        lines.push(line);
      }

      if (config.bloom) {
        composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.8, 0.1, 1.0));
      }

      const pointer = new THREE.Vector2(2, 2);
      const pointerScene = new THREE.Vector3();
      const rayDirection = new THREE.Vector3();
      const pointerVector = new THREE.Vector3();
      const updatePointer = (event: PointerEvent) => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
      };
      const resize = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer?.setSize(width, height, false);
        composer?.setSize(width, height);
        lineMaterials.forEach((material) => material.resolution.set(width, height));
      };

      window.addEventListener('pointermove', updatePointer, { passive: true });
      window.addEventListener('resize', resize);
      resize();

      const positionAttribute = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
      const colorAttribute = particleGeometry.getAttribute('color') as THREE.BufferAttribute;
      const animate = () => {
        animationFrame = window.requestAnimationFrame(animate);

        pointerVector.set(pointer.x, pointer.y, 0.5).unproject(camera);
        rayDirection.copy(pointerVector).sub(camera.position).normalize();
        pointerScene.copy(camera.position).addScaledVector(rayDirection, -camera.position.z / rayDirection.z);

        for (let index = 0; index < config.particles; index += 1) {
          const offset = index * 3;
          const x = positions[offset];
          const y = positions[offset + 1];
          const z = positions[offset + 2];
          const dx = x - pointerScene.x;
          const dy = y - pointerScene.y;
          const dz = z - pointerScene.z;
          const distance = Math.hypot(dx, dy, dz);

          positions[offset] += (originalPositions[offset] - positions[offset]) * 0.02;
          positions[offset + 1] += (originalPositions[offset + 1] - positions[offset + 1]) * 0.02;
          positions[offset + 2] += (originalPositions[offset + 2] - positions[offset + 2]) * 0.02;

          const colorMix = distance < INTERACTION_RADIUS ? Math.min(0.4, (1 - distance / INTERACTION_RADIUS) * 0.4) : 0;
          if (colorMix > 0 && distance > 0) {
            const repulsion = (1 - distance / INTERACTION_RADIUS) * 0.04;
            positions[offset] += (dx / distance) * repulsion;
            positions[offset + 1] += (dy / distance) * repulsion;
            positions[offset + 2] += (dz / distance) * repulsion;
          }
          colors[offset] = BASE_PARTICLE_COLOR.r + (INTERACTION_COLOR.r - BASE_PARTICLE_COLOR.r) * colorMix;
          colors[offset + 1] = BASE_PARTICLE_COLOR.g + (INTERACTION_COLOR.g - BASE_PARTICLE_COLOR.g) * colorMix;
          colors[offset + 2] = BASE_PARTICLE_COLOR.b + (INTERACTION_COLOR.b - BASE_PARTICLE_COLOR.b) * colorMix;
        }

        positionAttribute.needsUpdate = true;
        colorAttribute.needsUpdate = true;
        lines.forEach((line) => {
          line.position.z += 0.12;
          if (line.position.z > 90) line.position.z = -90;
        });

        if (composer) {
          composer.render();
        } else {
          renderer?.render(scene, camera);
        }
      };

      animate();

      return () => {
        window.cancelAnimationFrame(animationFrame);
        window.removeEventListener('pointermove', updatePointer);
        window.removeEventListener('resize', resize);
        particleGeometry?.dispose();
        particleMaterial?.dispose();
        lineGeometries.forEach((geometry) => geometry.dispose());
        lineMaterials.forEach((material) => material.dispose());
        composer?.passes.forEach((pass) => pass.dispose());
        composer?.dispose();
        renderer?.dispose();
        renderer?.forceContextLoss();
        canvas.remove();
      };
    } catch {
      renderer?.dispose();
      renderer?.forceContextLoss();
      layer.querySelector('.particle-background-canvas')?.remove();
    }
  }, [reducedMotion]);

  return (
    <div ref={layerRef} className="particle-background" aria-hidden="true">
      <div className="particle-energy-fallback" />
    </div>
  );
}
