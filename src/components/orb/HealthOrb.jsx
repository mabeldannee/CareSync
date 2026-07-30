import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

// ─── WebGL detection ─────────────────────────────────────────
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

// ─── Orbiting particle ────────────────────────────────────────
function OrbitParticle({ radius, speed, color, size = 0.04, phase = 0, tilt = 0 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * speed + phase;
    const x = Math.cos(t) * radius;
    const z = Math.sin(t) * radius * Math.cos(tilt);
    const y = Math.sin(t) * radius * Math.sin(tilt);
    ref.current.position.set(x, y, z);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        roughness={0}
        metalness={0}
      />
    </mesh>
  );
}

// ─── Glass sphere ─────────────────────────────────────────────
function GlassSphere() {
  const meshRef = useRef();
  const lightRef = useRef();

  // 60 bpm = 1 beat/s — pulse via sin wave
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pulse = 0.5 + 0.5 * Math.sin(t * Math.PI * 2); // 60 bpm
    if (lightRef.current) {
      lightRef.current.intensity = 1.2 + pulse * 1.8;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
      meshRef.current.rotation.x += 0.0003;
    }
  });

  return (
    <group>
      {/* Pulsing point light inside sphere */}
      <pointLight ref={lightRef} color="#52A896" intensity={1.5} distance={4} />

      {/* Main glass orb */}
      <Float speed={0.6} rotationIntensity={0.1} floatIntensity={0.3}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshTransmissionMaterial
            transmission={0.95}
            thickness={0.4}
            roughness={0.04}
            chromaticAberration={0.06}
            anisotropy={0.2}
            distortion={0.05}
            distortionScale={0.3}
            temporalDistortion={0.1}
            color="#3E8E7E"
            attenuationColor="#1D6B5E"
            attenuationDistance={1.5}
            ior={1.35}
          />
        </mesh>
      </Float>

      {/* Orbiting data particles */}
      <OrbitParticle radius={1.45} speed={0.4}  color="#52A896" size={0.042} phase={0}           tilt={0.3} />
      <OrbitParticle radius={1.6}  speed={0.28} color="#E8846B" size={0.035} phase={Math.PI}     tilt={-0.5} />
      <OrbitParticle radius={1.55} speed={0.55} color="#D4A96A" size={0.028} phase={Math.PI/2}   tilt={0.8} />
      <OrbitParticle radius={1.5}  speed={0.35} color="#52A896" size={0.022} phase={Math.PI*1.5} tilt={-0.2} />
      <OrbitParticle radius={1.7}  speed={0.2}  color="#E8846B" size={0.018} phase={Math.PI/3}   tilt={1.1} />
    </group>
  );
}

// ─── CSS Fallback Orb ─────────────────────────────────────────
function FallbackOrb() {
  return (
    <div className="fallback-orb-container" role="img" aria-label="CareSync health orb">
      <div className="fallback-orb" />
      <div className="fallback-particle fallback-particle-1" />
      <div className="fallback-particle fallback-particle-2" />
      <div className="fallback-particle fallback-particle-3" />
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────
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
      {/* Ambient glow underneath */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, #3E8E7E 0%, transparent 70%)',
          transform: 'scale(0.7) translateY(20%)',
        }}
      />
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.3} color="#1D4038" />
        <directionalLight position={[3, 3, 2]} intensity={0.8} color="#FBF9F6" />
        <directionalLight position={[-2, -1, -2]} intensity={0.4} color="#3E8E7E" />

        <Suspense fallback={null}>
          <Environment preset="city" />
          <GlassSphere />
        </Suspense>
      </Canvas>
    </div>
  );
}
