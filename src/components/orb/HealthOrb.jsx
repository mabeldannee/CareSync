import { Suspense, useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

// ─── WebGL Detection ──────────────────────────────────────────
function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

// ─── Glowing Particle Swarm inside Glass Orb ──────────────────
function MedicalParticleSwarm({ count = 2000 }) {
  const pointsRef = useRef();

  // Generate particle coordinates for Waveform, Helix, and Cross morphing
  const { positions, colorArray } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const tealColor = new THREE.Color("#2ECC9B");
    const coralColor = new THREE.Color("#E8846B");
    const goldColor = new THREE.Color("#D4A96A");

    for (let i = 0; i < count; i++) {
      // Base sphere distribution
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 0.2 + Math.random() * 0.7;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const choice = Math.random();
      const c = choice < 0.6 ? tealColor : choice < 0.85 ? coralColor : goldColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { positions: pos, colorArray: colors };
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    const positionAttr = pointsRef.current.geometry.attributes.position;
    const array = positionAttr.array;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const x0 = positions[idx];
      const y0 = positions[idx + 1];
      const z0 = positions[idx + 2];

      // S0: Neural Network
      const nnPulse = Math.sin(x0 * 5 + t) * Math.cos(y0 * 5 + t) * 0.1;
      const s0x = x0 + nnPulse;
      const s0y = y0 + nnPulse;
      const s0z = z0 + nnPulse;

      // S1: DNA Helix
      const hY = y0 * 1.2;
      const hAngle = hY * 8 - t;
      const hStrand = (i % 2 === 0) ? 1 : -1;
      const hRadius = 0.35 + (x0 * 0.05); 
      const s1x = Math.cos(hAngle) * hRadius * hStrand;
      const s1y = hY;
      const s1z = Math.sin(hAngle) * hRadius * hStrand;

      // S2: Heartbeat
      const ekg = Math.sin(x0 * 10 - t * 3) * Math.exp(-Math.pow(x0 * 3, 2)) * 0.5;
      const s2x = x0 * 1.2;
      const s2y = y0 * 0.1 + ekg;
      const s2z = z0 * 0.1;

      // S3: Medical Cross
      const isVertical = (i % 2) === 0;
      const s3x = isVertical ? x0 * 0.25 : x0 * 0.8;
      const s3y = isVertical ? y0 * 0.8 : y0 * 0.25;
      const s3z = z0 * 0.15;

      const cycleTime = 24; 
      const timeInCycle = t % cycleTime;
      const stateIdx = Math.floor((timeInCycle / cycleTime) * 4);
      const nextStateIdx = (stateIdx + 1) % 4;
      const rawProgress = ((timeInCycle / cycleTime) * 4) % 1;
      
      let progress = 0;
      if (rawProgress > 0.6) {
          const p = (rawProgress - 0.6) / 0.4;
          progress = p * p * (3 - 2 * p); 
      }

      const sx = [s0x, s1x, s2x, s3x];
      const sy = [s0y, s1y, s2y, s3y];
      const sz = [s0z, s1z, s2z, s3z];

      array[idx] = sx[stateIdx] * (1 - progress) + sx[nextStateIdx] * progress;
      array[idx + 1] = sy[stateIdx] * (1 - progress) + sy[nextStateIdx] * progress;
      array[idx + 2] = sz[stateIdx] * (1 - progress) + sz[nextStateIdx] * progress;
    }

    positionAttr.needsUpdate = true;
    pointsRef.current.rotation.y = t * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colorArray, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ─── Translucent Medical Glass Orb Shell ───────────────────────
function GlassIntelligenceOrb() {
  const meshRef = useRef();
  const lightRef = useRef();

  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();
    const pulse = 0.5 + 0.5 * Math.sin(t * Math.PI * 1.5); // 60 bpm pulse

    if (lightRef.current) {
      lightRef.current.intensity = 1.2 + pulse * 1.5;
    }

    if (meshRef.current) {
      // Gentle mouse parallax and rotation
      meshRef.current.rotation.y = t * 0.08 + mouse.x * 0.2;
      meshRef.current.rotation.x = Math.sin(t * 0.05) * 0.08 + mouse.y * 0.1;
    }
  });

  return (
    <group>
      {/* Internal Pulsing Light Source */}
      <pointLight ref={lightRef} color="#2ECC9B" intensity={2} distance={4} />

      {/* Main Glass Shell */}
      <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.35}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[1.05, 64, 64]} />
          <MeshTransmissionMaterial
            transmission={0.96}
            thickness={0.45}
            roughness={0.03}
            chromaticAberration={0.07}
            anisotropy={0.35}
            distortion={0.08}
            distortionScale={0.3}
            temporalDistortion={0.1}
            color="#1E8E6E"
            attenuationColor="#060E0B"
            attenuationDistance={1.6}
            ior={1.38}
          />
        </mesh>

        {/* Particle Swarm Core */}
        <MedicalParticleSwarm count={2000} />
      </Float>
    </group>
  );
}

// ─── CSS Fallback for Non-WebGL Browsers ──────────────────────
function FallbackOrb() {
  return (
    <div className="fallback-orb-container relative w-64 h-64 mx-auto" role="img" aria-label="CareSync Medical Intelligence Orb">
      <div className="fallback-orb absolute inset-0 rounded-full bg-gradient-to-br from-[#2ECC9B] to-[#1E8E6E] opacity-60 blur-xl animate-pulse" />
      <div className="fallback-particle fallback-particle-1 absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-[#E8846B] blur-sm animate-ping" />
      <div className="fallback-particle fallback-particle-2 absolute top-2/3 right-1/4 w-6 h-6 rounded-full bg-[#D4A96A] blur-sm animate-bounce" />
      <div className="fallback-particle fallback-particle-3 absolute bottom-1/4 left-1/2 w-3 h-3 rounded-full bg-[#2ECC9B] blur-sm animate-pulse" />
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────
export function HealthOrb({ className = '' }) {
  const [hasWebGL, setHasWebGL] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setHasWebGL(canUseWebGL());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (!hasWebGL) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <FallbackOrb />
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      {/* Ambient Emerald Radial Glow */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-35"
        style={{
          background: 'radial-gradient(circle, #2ECC9B 0%, transparent 70%)',
          transform: 'scale(0.8) translateY(10%)',
        }}
      />
      <Canvas
        camera={{ position: [0, 0, 3.4], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.4} color="#060E0B" />
        <directionalLight position={[4, 4, 3]} intensity={1.2} color="#F0EDE6" />
        <directionalLight position={[-3, -2, -2]} intensity={0.5} color="#2ECC9B" />

        <Suspense fallback={null}>
          <Environment preset="city" />
          <GlassIntelligenceOrb />
        </Suspense>
      </Canvas>
    </div>
  );
}
