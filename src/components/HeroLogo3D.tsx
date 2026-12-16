import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { ThemeMode } from './Navbar';

interface HeroLogo3DProps {
  theme: ThemeMode;
}

function createPetalShape(): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.38);
  shape.bezierCurveTo(0.26, 0.96, 0.4, 0.56, 0, 0.28);
  shape.bezierCurveTo(-0.4, 0.56, -0.26, 0.96, 0, 1.38);

  const hole = new THREE.Path();
  hole.absarc(0, 0.92, 0.1, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

export function HeroLogo3D({ theme }: HeroLogo3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const cappedDpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(cappedDpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 4.65);

    const keyLight = new THREE.DirectionalLight('#F7F5F0', 2.2);
    keyLight.position.set(2.8, 3.5, 4.2);
    scene.add(keyLight);

    const brassRim = new THREE.PointLight('#B08D57', 4.0, 14);
    brassRim.position.set(-2.4, 1.4, 2.8);
    scene.add(brassRim);

    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    // 8-pointed extruded mandala petals matching the uploaded Nexa Mind AI logo
    const petalShape = createPetalShape();
    const petalGeo = new THREE.ExtrudeGeometry(petalShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 3,
      curveSegments: 24,
    });
    petalGeo.translate(0, 0, -0.07);

    const sageMat = new THREE.MeshPhysicalMaterial({
      color: '#6C9B7D',
      metalness: 0.55,
      roughness: 0.24,
      clearcoat: 0.8,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.35,
    });

    const brassMat = new THREE.MeshPhysicalMaterial({
      color: '#B08D57',
      metalness: 0.9,
      roughness: 0.22,
      clearcoat: 0.6,
      envMapIntensity: 1.4,
    });

    const petalCount = 8;
    const petalMesh = new THREE.InstancedMesh(petalGeo, sageMat, petalCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < petalCount; i++) {
      dummy.position.set(0, 0, 0);
      dummy.rotation.set(0, 0, (i * Math.PI) / 4);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      petalMesh.setMatrixAt(i, dummy.matrix);
    }
    petalMesh.instanceMatrix.needsUpdate = true;
    logoGroup.add(petalMesh);

    // Central interlocking torus ring + inner brass medallion
    const centerRingGeo = new THREE.TorusGeometry(0.32, 0.042, 16, 64);
    const centerRing = new THREE.Mesh(centerRingGeo, brassMat);
    logoGroup.add(centerRing);

    const outerHaloGeo = new THREE.TorusGeometry(1.52, 0.012, 12, 96);
    const outerHaloMat = new THREE.MeshBasicMaterial({
      color: '#B08D57',
      transparent: true,
      opacity: 0.4,
    });
    const outerHalo = new THREE.Mesh(outerHaloGeo, outerHaloMat);
    logoGroup.add(outerHalo);

    // 8 instanced orbital accents around the mandala tips
    const sparkGeo = new THREE.OctahedronGeometry(0.038, 0);
    const sparks = new THREE.InstancedMesh(sparkGeo, brassMat, 8);
    logoGroup.add(sparks);

    renderer.compile(scene, camera);

    const handleResize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    handleResize();
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Procedural Spring-Damper Physics for Cursor Response & Click Spin
    let targetTiltX = 0;
    let targetTiltY = 0;
    let tiltX = 0;
    let tiltY = 0;
    let velTiltX = 0;
    let velTiltY = 0;
    let spinAngle = 0;
    let spinBoost = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / Math.max(window.innerWidth * 0.5, 1);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / Math.max(window.innerHeight * 0.5, 1);
      targetTiltY = THREE.MathUtils.clamp(nx, -1, 1) * 0.65;
      targetTiltX = THREE.MathUtils.clamp(ny, -1, 1) * -0.5;
    };

    const onClick = () => {
      spinBoost += 7.5;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('click', onClick);

    let rafId = 0;
    let prevTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      const elapsed = now * 0.001;

      const stiffness = 90;
      const damping = 11;
      const fx = (targetTiltX - tiltX) * stiffness;
      const fy = (targetTiltY - tiltY) * stiffness;
      velTiltX = (velTiltX + fx * dt) * Math.exp(-damping * dt);
      velTiltY = (velTiltY + fy * dt) * Math.exp(-damping * dt);
      tiltX += velTiltX * dt;
      tiltY += velTiltY * dt;

      // Continuous spin + click boost decay
      spinBoost *= Math.exp(-3.4 * dt);
      spinAngle += (0.55 + spinBoost) * dt;

      logoGroup.rotation.x = tiltX;
      logoGroup.rotation.y = tiltY + Math.sin(spinAngle * 0.7) * 0.35;
      logoGroup.rotation.z = spinAngle * 0.42;

      outerHalo.rotation.x = Math.PI * 0.18 + tiltX * 0.5;
      outerHalo.rotation.y = elapsed * 0.35;

      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + elapsed * 0.3;
        const r = 1.52 + Math.sin(elapsed * 2 + i) * 0.04;
        dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, Math.sin(elapsed + i) * 0.12);
        dummy.rotation.set(elapsed, elapsed * 0.8, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        sparks.setMatrixAt(i, dummy.matrix);
      }
      sparks.instanceMatrix.needsUpdate = true;

      const isDark = themeRef.current === 'dark';
      sageMat.color.lerp(new THREE.Color(isDark ? '#8DB89B' : '#2C5E47'), 0.08);
      outerHaloMat.opacity = isDark ? 0.35 : 0.45;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('click', onClick);
      petalGeo.dispose();
      sageMat.dispose();
      brassMat.dispose();
      centerRingGeo.dispose();
      outerHaloGeo.dispose();
      outerHaloMat.dispose();
      sparkGeo.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <canvas
        ref={canvasRef}
        data-portal-cursor="Spin"
        aria-label="Spinning 3D Nexa Mind AI mandala logo responsive to cursor"
        className="h-full w-full cursor-pointer"
      />
    </div>
  );
}
