import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw, Sparkles } from 'lucide-react';

type ShaderPreset = 'obsidian-brass' | 'emerald-stone' | 'wireframe';

interface WebGLShaderCanvasProps {
  className?: string;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uImpulse;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Multi-harmonic organic wave displacement
    float waveA = sin(pos.x * 2.6 + uTime * 1.15) * cos(pos.y * 2.4 - uTime * 0.85);
    float waveB = sin(pos.z * 3.1 + uTime * 0.95) * 0.5;
    float pointerPull = dot(normalize(pos.xy + vec2(0.0001)), uPointer) * 0.14;
    float shockwave = sin(length(pos.xy) * 6.5 - uTime * 8.0) * uImpulse * 0.24;

    float disp = (waveA * 0.14 + waveB * 0.08) + pointerPull * 0.45 + shockwave;
    pos += normal * disp;

    vDisplacement = disp;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uImpulse;
  uniform vec3 uBaseColor;
  uniform vec3 uEmeraldColor;
  uniform vec3 uBrassColor;
  uniform vec2 uResolution;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Fresnel rim lighting
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.6);

    // Directional studio key light (no expensive shadow maps)
    vec3 keyLight = normalize(vec3(0.6, 0.8, 0.5));
    float diff = max(dot(normal, keyLight), 0.0);

    vec3 fillLight = normalize(vec3(-0.7, -0.3, 0.4));
    float fill = max(dot(normal, fillLight), 0.0);

    float ridge = smoothstep(-0.12, 0.22, vDisplacement);

    vec3 col = uBaseColor;
    col = mix(col, uEmeraldColor, diff * 0.72 + ridge * 0.32);
    col += uBrassColor * (fresnel * 1.15 + fill * 0.28 + uImpulse * 0.35);

    // Specular highlight
    vec3 halfVec = normalize(keyLight + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 36.0);
    col += uBrassColor * spec * 0.65;

    // Subtle film grain + radial editorial tone (single pass)
    vec2 screenUv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    float grain = (hash(screenUv * 900.0 + fract(uTime)) - 0.5) * 0.032;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const PRESET_COLORS: Record<
  ShaderPreset,
  { base: string; emerald: string; brass: string; wireframe: boolean; label: string }
> = {
  'obsidian-brass': {
    base: '#121A17',
    emerald: '#1E3F32',
    brass: '#B08D57',
    wireframe: false,
    label: 'Obsidian & Brass',
  },
  'emerald-stone': {
    base: '#1E3F32',
    emerald: '#32634F',
    brass: '#D8BC8B',
    wireframe: false,
    label: 'Emerald Stone',
  },
  wireframe: {
    base: '#121A17',
    emerald: '#1E3F32',
    brass: '#B08D57',
    wireframe: true,
    label: 'Wireframe Mesh',
  },
};

export function WebGLShaderCanvas({ className = '' }: WebGLShaderCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const presetRef = useRef<ShaderPreset>('obsidian-brass');
  const triggerImpulseRef = useRef<() => void>(() => {});
  const resetOrbitRef = useRef<() => void>(() => {});

  const [preset, setPreset] = useState<ShaderPreset>('obsidian-brass');
  const [readyProgress, setReadyProgress] = useState(0);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [fps, setFps] = useState(60);
  const [dprValue, setDprValue] = useState(1);

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      queueMicrotask(() => {
        setWebglError('WebGL2 context unavailable in this browser.');
      });
      return;
    }

    const cappedDpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(cappedDpr);
    renderer.setClearColor('#121A17', 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    // Custom GLSL Shader Material
    const uniforms = {
      uTime: { value: 0 },
      uImpulse: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uBaseColor: { value: new THREE.Color('#121A17') },
      uEmeraldColor: { value: new THREE.Color('#1E3F32') },
      uBrassColor: { value: new THREE.Color('#B08D57') },
      uResolution: { value: new THREE.Vector2(800, 600) },
    };

    const sculptureGeo = new THREE.IcosahedronGeometry(1.32, 36);
    const sculptureMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      wireframe: false,
    });
    const sculpture = new THREE.Mesh(sculptureGeo, sculptureMat);
    scene.add(sculpture);

    // Architectural Orbital Brass Ring
    const ringGeo = new THREE.TorusGeometry(2.08, 0.012, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#B08D57',
      transparent: true,
      opacity: 0.65,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI * 0.36;
    orbitalRing.rotation.y = Math.PI * 0.12;
    scene.add(orbitalRing);

    // InstancedMesh for 96 orbital particles (zero per-particle draw calls)
    const particleCount = 96;
    const particleGeo = new THREE.OctahedronGeometry(0.026, 0);
    const particleMat = new THREE.MeshBasicMaterial({
      color: '#B08D57',
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    const dummy = new THREE.Object3D();
    const particleSeeds = Array.from({ length: particleCount }, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2,
      radius: 1.9 + ((i * 37) % 100) * 0.012,
      yOffset: (((i * 53) % 100) / 100 - 0.5) * 1.4,
      speed: 0.15 + ((i * 17) % 10) * 0.022,
      scale: 0.6 + ((i * 29) % 10) * 0.08,
    }));
    scene.add(particles);

    // Pre-compile shaders cleanly
    renderer.compile(scene, camera);
    queueMicrotask(() => {
      setDprValue(cappedDpr);
      setReadyProgress(100);
    });

    const handleResize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      setDprValue(dpr);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      uniforms.uResolution.value.set(w * dpr, h * dpr);
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Procedural Spring Physics State
    let rotX = 0.18;
    let rotY = 0;
    let targetRotX = 0.18;
    let targetRotY = 0;
    let velRotX = 0;
    let velRotY = 0;
    let impulse = 0;
    let impulseVel = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    const pointerTarget = new THREE.Vector2(0, 0);

    triggerImpulseRef.current = () => {
      impulseVel += 6.5;
      velRotY += 2.2;
    };

    resetOrbitRef.current = () => {
      targetRotX = 0.18;
      targetRotY = 0;
      velRotX = 0;
      velRotY = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointerTarget.set(nx, ny);

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        targetRotY += dx * 0.0085;
        targetRotX += dy * 0.0065;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging) {
        isDragging = false;
        try {
          canvas.releasePointerCapture(e.pointerId);
        } catch {
          // ignore if pointer already released
        }
      }
    };

    const onClick = () => {
      impulseVel += 5.4;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('click', onClick);

    let rafId = 0;
    let prevTime = performance.now();
    let fpsCounter = 0;
    let fpsTimer = 0;

    const animate = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      const elapsed = now * 0.001;

      fpsCounter += 1;
      fpsTimer += dt;
      if (fpsTimer >= 0.6) {
        setFps(Math.min(120, Math.round(fpsCounter / fpsTimer)));
        fpsCounter = 0;
        fpsTimer = 0;
      }

      // Sync active shader preset smoothly
      const activeCfg = PRESET_COLORS[presetRef.current];
      uniforms.uBaseColor.value.lerp(new THREE.Color(activeCfg.base), 0.1);
      uniforms.uEmeraldColor.value.lerp(new THREE.Color(activeCfg.emerald), 0.1);
      uniforms.uBrassColor.value.lerp(new THREE.Color(activeCfg.brass), 0.1);
      sculptureMat.wireframe = activeCfg.wireframe;

      // Ambient rotation + spring-damper physics
      if (!isDragging) {
        targetRotY += dt * 0.24;
      }
      const stiffness = 95;
      const damping = 12;

      const forceX = (targetRotX + pointerTarget.y * -0.22 - rotX) * stiffness;
      const forceY = (targetRotY + pointerTarget.x * 0.28 - rotY) * stiffness;
      velRotX = (velRotX + forceX * dt) * Math.exp(-damping * dt);
      velRotY = (velRotY + forceY * dt) * Math.exp(-damping * dt);
      rotX += velRotX * dt;
      rotY += velRotY * dt;

      // Impulse spring back to 0
      const impForce = -impulse * 70;
      impulseVel = (impulseVel + impForce * dt) * Math.exp(-8.5 * dt);
      impulse = Math.max(0, impulse + impulseVel * dt);

      sculpture.rotation.x = rotX;
      sculpture.rotation.y = rotY;
      orbitalRing.rotation.z = elapsed * 0.22;
      orbitalRing.rotation.x = Math.PI * 0.36 + rotX * 0.3;

      uniforms.uTime.value = elapsed;
      uniforms.uImpulse.value = impulse;
      uniforms.uPointer.value.lerp(pointerTarget, 0.1);

      // Update InstancedMesh positions
      for (let i = 0; i < particleCount; i++) {
        const s = particleSeeds[i];
        const a = s.angle + elapsed * s.speed + rotY * 0.4;
        const r = s.radius + impulse * 0.28;
        dummy.position.set(
          Math.cos(a) * r,
          s.yOffset + Math.sin(elapsed * 0.8 + i) * 0.08,
          Math.sin(a) * r
        );
        dummy.rotation.set(elapsed + i, elapsed * 0.7, 0);
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        particles.setMatrixAt(i, dummy.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('click', onClick);
      sculptureGeo.dispose();
      sculptureMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#121A17] text-[#F7F5F0] ${className}`}
    >
      {webglError ? (
        <div className="flex h-full items-center justify-center p-8 text-center text-xs text-[#F7F5F0]/80">
          {webglError}
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive Three.js GLSL shader sculpture — drag to orbit, click to pulse"
        />
      )}

      {/* Preloader bar (fades once shaders compile) */}
      {readyProgress < 100 && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#121A17]">
          <span className="font-mono text-xs text-[#B08D57]">
            COMPILING GLSL SHADERS · {readyProgress}%
          </span>
        </div>
      )}

      {/* Top Telemetry Overlay */}
      <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5">
        <div className="inline-flex items-center gap-2 border border-[#F7F5F0]/20 bg-[#121A17]/75 px-3 py-1.5 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B08D57]" />
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#F7F5F0]/90 uppercase">
            WebGL GLSL · DPR {dprValue} (Max 2) · InstancedMesh (96) · {fps} FPS
          </span>
        </div>

        <span className="border border-[#B08D57]/40 bg-[#121A17]/75 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#B08D57] uppercase backdrop-blur-sm">
          Drag to Orbit · Click for Spring Impulse
        </span>
      </div>

      {/* Bottom Interactive Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#F7F5F0]/15 bg-[#121A17]/80 px-4 py-3 backdrop-blur-sm sm:px-5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Shader presets">
          {(Object.keys(PRESET_COLORS) as ShaderPreset[]).map((key) => {
            const active = preset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPreset(key)}
                className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors duration-200 cursor-pointer ${
                  active
                    ? 'border-[#B08D57] bg-[#1E3F32] text-[#F7F5F0]'
                    : 'border-[#F7F5F0]/20 bg-transparent text-[#F7F5F0]/75 hover:border-[#F7F5F0]/50 hover:text-[#F7F5F0]'
                }`}
              >
                {PRESET_COLORS[key].label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => triggerImpulseRef.current()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#B08D57]/60 bg-[#B08D57]/15 px-3.5 py-1 text-[11px] font-medium text-[#F7F5F0] transition-colors duration-200 hover:bg-[#B08D57] hover:text-[#121A17] cursor-pointer"
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Trigger Spring Pulse</span>
          </button>

          <button
            type="button"
            onClick={() => resetOrbitRef.current()}
            className="inline-flex items-center gap-1 rounded-full border border-[#F7F5F0]/20 px-3 py-1 text-[11px] font-medium text-[#F7F5F0]/80 transition-colors duration-200 hover:border-[#F7F5F0]/50 hover:text-[#F7F5F0] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
