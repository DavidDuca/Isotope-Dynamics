import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Trail, Float } from "@react-three/drei";
import * as THREE from "three";

const URANIUM = "#ccff00";
const URANIUM_DIM = "#9fcc00";

function Nucleon({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.18, 24, 24]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.3} />
    </mesh>
  );
}

function Nucleus() {
  const ref = useRef<THREE.Group>(null);
  // Cluster of protons (uranium green) and neutrons (white-ish)
  const nucleons = useMemo(() => {
    const arr: { p: [number, number, number]; c: string }[] = [];
    const count = 14;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 0.32;
      arr.push({
        p: [r * Math.cos(theta) * Math.sin(phi), r * Math.sin(theta) * Math.sin(phi), r * Math.cos(phi)],
        c: i % 2 === 0 ? URANIUM : "#e8ffb3",
      });
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.6;
      ref.current.rotation.x = clock.elapsedTime * 0.25;
    }
  });

  return (
    <group ref={ref}>
      {/* Glow halo */}
      <mesh>
        <sphereGeometry args={[0.65, 32, 32]} />
        <meshBasicMaterial color={URANIUM} transparent opacity={0.12} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color={URANIUM} transparent opacity={0.18} />
      </mesh>
      {nucleons.map((n, i) => (
        <Nucleon key={i} position={n.p} color={n.c} />
      ))}
      <pointLight position={[0, 0, 0]} intensity={2} color={URANIUM} distance={6} />
    </group>
  );
}

function Electron({ radius, speed, tilt, phase }: { radius: number; speed: number; tilt: [number, number, number]; phase: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.elapsedTime * speed + phase;
      ref.current.position.x = Math.cos(t) * radius;
      ref.current.position.z = Math.sin(t) * radius;
    }
  });
  return (
    <Trail width={1.2} length={6} color={URANIUM} attenuation={(w) => w * w}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color={URANIUM} emissive={URANIUM} emissiveIntensity={3} />
      </mesh>
    </Trail>
  );
}

function OrbitRing({ radius, tilt, electrons }: { radius: number; tilt: [number, number, number]; electrons: number }) {
  return (
    <group rotation={tilt}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.006, 8, 160]} />
        <meshBasicMaterial color={URANIUM_DIM} transparent opacity={0.45} />
      </mesh>
      {Array.from({ length: electrons }).map((_, i) => (
        <Electron
          key={i}
          radius={radius}
          speed={1.4 - radius * 0.2}
          tilt={[0, 0, 0]}
          phase={(i * Math.PI * 2) / electrons}
        />
      ))}
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[6, 6, 6]} intensity={1.2} color={URANIUM} />
      <pointLight position={[-6, -3, -4]} intensity={0.6} color="#ffffff" />
      <Stars radius={60} depth={40} count={1800} factor={3} fade speed={0.4} />
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <Nucleus />
      </Float>
      <OrbitRing radius={1.6} tilt={[0.4, 0, 0]} electrons={2} />
      <OrbitRing radius={2.3} tilt={[-0.3, 1.0, 0.3]} electrons={3} />
      <OrbitRing radius={3.0} tilt={[1.1, 0.4, 0.2]} electrons={2} />
      <OrbitRing radius={3.7} tilt={[0.2, -0.8, 0.9]} electrons={1} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
}

export default function AtomScene() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 2]}>
        <SceneContent />
      </Canvas>
    </div>
  );
}
