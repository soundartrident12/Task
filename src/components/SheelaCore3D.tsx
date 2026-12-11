"use client";

import React, { Component, Suspense, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { WorkflowScenarioId } from "@/data/sheelaData";

interface SheelaCore3DProps {
  activeScenario: WorkflowScenarioId;
  isHovered?: boolean;
}

const SCENARIO_CONFIG: Record<
  WorkflowScenarioId,
  {
    coreColor: string;
    emissiveColor: string;
    ringColor: string;
    pulseSpeed: number;
    distort: number;
    orbitSpeed: number;
  }
> = {
  eligibility: {
    coreColor: "#2E6F65",
    emissiveColor: "#1F5A52",
    ringColor: "#7FB7AA",
    pulseSpeed: 0.9,
    distort: 0.22,
    orbitSpeed: 0.28,
  },
  benefits: {
    coreColor: "#D95D39",
    emissiveColor: "#A84428",
    ringColor: "#E8A08A",
    pulseSpeed: 1.1,
    distort: 0.26,
    orbitSpeed: 0.34,
  },
  "post-discharge": {
    coreColor: "#2E6F65",
    emissiveColor: "#2A5F58",
    ringColor: "#8CBEB4",
    pulseSpeed: 1.25,
    distort: 0.3,
    orbitSpeed: 0.4,
  },
};

function NeuralPulseScene({
  activeScenario,
  isHovered = false,
}: SheelaCore3DProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const outerShellRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);

  const config = SCENARIO_CONFIG[activeScenario];

  const targetCoreColor = useMemo(() => new THREE.Color(config.coreColor), [config.coreColor]);
  const targetEmissiveColor = useMemo(() => new THREE.Color(config.emissiveColor), [config.emissiveColor]);
  const targetRingColor = useMemo(() => new THREE.Color(config.ringColor), [config.ringColor]);

  const outerMatRef = useRef<{
    color: THREE.Color;
    emissive: THREE.Color;
    distort: number;
    speed: number;
    emissiveIntensity: number;
  } | null>(null);
  const ringMat1Ref = useRef<THREE.MeshStandardMaterial>(null);
  const ringMat2Ref = useRef<THREE.MeshStandardMaterial>(null);
  const ringMat3Ref = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const d = Math.min(delta, 0.05);
    const hover = isHovered ? 1 : 0;

    if (rootGroupRef.current) {
      const targetRotX = -state.pointer.y * 0.16 + 0.08;
      const targetRotY = state.pointer.x * 0.22;
      rootGroupRef.current.rotation.x = THREE.MathUtils.damp(rootGroupRef.current.rotation.x, targetRotX, 3.2, d);
      rootGroupRef.current.rotation.y = THREE.MathUtils.damp(rootGroupRef.current.rotation.y, targetRotY, 3.2, d);
      rootGroupRef.current.position.y = THREE.MathUtils.damp(rootGroupRef.current.position.y, hover * 0.04, 2.5, d);
    }

    const breath = 1 + Math.sin(t * config.pulseSpeed) * 0.032;
    if (outerShellRef.current) {
      outerShellRef.current.scale.setScalar(THREE.MathUtils.damp(outerShellRef.current.scale.x, breath + hover * 0.015, 3, d));
      outerShellRef.current.rotation.y += d * 0.11;
      outerShellRef.current.rotation.z += d * 0.035;
    }

    if (innerCoreRef.current) {
      const innerBreath = 1 + Math.cos(t * (config.pulseSpeed * 1.1) + 0.4) * 0.05;
      innerCoreRef.current.scale.setScalar(innerBreath);
      innerCoreRef.current.rotation.y -= d * 0.2;
      innerCoreRef.current.rotation.x += d * 0.11;
    }

    if (haloRef.current) {
      const haloScale = 1.85 + Math.sin(t * 0.9) * 0.04;
      haloRef.current.scale.setScalar(haloScale);
      const mat = haloRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.1 + Math.sin(t * 0.9) * 0.015;
    }

    if (outerMatRef.current) {
      outerMatRef.current.color.lerp(targetCoreColor, d * 2.2);
      outerMatRef.current.emissive.lerp(targetEmissiveColor, d * 2.2);
      outerMatRef.current.distort = THREE.MathUtils.damp(outerMatRef.current.distort, config.distort + hover * 0.03, 2.5, d);
      outerMatRef.current.speed = THREE.MathUtils.damp(outerMatRef.current.speed, 1.1 + config.pulseSpeed * 0.35, 2.5, d);
      outerMatRef.current.emissiveIntensity = THREE.MathUtils.damp(outerMatRef.current.emissiveIntensity, 0.42 + hover * 0.08, 2.5, d);
    }

    [ringMat1Ref.current, ringMat2Ref.current, ringMat3Ref.current].forEach((mat) => {
      if (mat) mat.color.lerp(targetRingColor, d * 2);
    });

    if (ring1Ref.current) ring1Ref.current.rotation.z += d * config.orbitSpeed * 0.75;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= d * config.orbitSpeed * 0.55;
    if (ring3Ref.current) ring3Ref.current.rotation.z += d * config.orbitSpeed * 0.9;
  });

  return (
    <group ref={rootGroupRef}>
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.22}>
        <mesh ref={haloRef}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#8CBEB4" transparent opacity={0.1} />
        </mesh>

        <mesh ref={outerShellRef}>
          <icosahedronGeometry args={[1.28, 48]} />
          <MeshDistortMaterial
            ref={(mat) => {
              outerMatRef.current = mat as unknown as {
                color: THREE.Color;
                emissive: THREE.Color;
                distort: number;
                speed: number;
                emissiveIntensity: number;
              };
            }}
            color="#2E6F65"
            emissive="#1F5A52"
            emissiveIntensity={0.42}
            roughness={0.22}
            metalness={0.28}
            transparent
            opacity={0.82}
            distort={0.22}
            speed={1.2}
          />
        </mesh>

        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.74, 1]} />
          <meshStandardMaterial
            color="#FAF8F5"
            emissive="#D95D39"
            emissiveIntensity={0.55}
            wireframe
            transparent
            opacity={0.42}
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>
      </Float>

      <group rotation={[0.92, 0.35, 0.2]}>
        <group ref={ring1Ref}>
          <mesh>
            <torusGeometry args={[1.95, 0.012, 20, 140]} />
            <meshStandardMaterial ref={ringMat1Ref} color="#7FB7AA" emissive="#2E6F65" emissiveIntensity={0.35} transparent opacity={0.62} roughness={0.4} metalness={0.2} />
          </mesh>
          <mesh position={[1.95, 0, 0]}>
            <sphereGeometry args={[0.082, 24, 24]} />
            <meshStandardMaterial color="#2E6F65" emissive="#7FE0CC" emissiveIntensity={1.15} roughness={0.25} metalness={0.2} />
          </mesh>
        </group>
      </group>

      <group rotation={[-0.78, -0.5, 0.6]}>
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[2.24, 0.01, 20, 140]} />
            <meshStandardMaterial ref={ringMat2Ref} color="#E8A08A" emissive="#D95D39" emissiveIntensity={0.32} transparent opacity={0.5} roughness={0.42} metalness={0.18} />
          </mesh>
          <mesh position={[-2.24, 0, 0]}>
            <sphereGeometry args={[0.092, 24, 24]} />
            <meshStandardMaterial color="#D95D39" emissive="#F7A88F" emissiveIntensity={1.2} roughness={0.22} metalness={0.2} />
          </mesh>
        </group>
      </group>

      <group rotation={[0.35, 1.05, -0.4]}>
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[2.5, 0.009, 20, 140]} />
            <meshStandardMaterial ref={ringMat3Ref} color="#8CBEB4" emissive="#2E6F65" emissiveIntensity={0.28} transparent opacity={0.42} roughness={0.45} metalness={0.15} />
          </mesh>
          <mesh position={[0, 2.5, 0]}>
            <sphereGeometry args={[0.076, 24, 24]} />
            <meshStandardMaterial color="#FAF8F5" emissive="#D95D39" emissiveIntensity={1.1} roughness={0.2} metalness={0.15} />
          </mesh>
        </group>
      </group>

      <Sparkles count={18} scale={5.6} size={1.2} speed={0.18} opacity={0.28} color="#8CBEB4" />
      <Sparkles count={10} scale={3.8} size={1.8} speed={0.12} opacity={0.18} color="#F2CFC2" />
    </group>
  );
}

function CoreFallback({ activeScenario }: { activeScenario: WorkflowScenarioId }) {
  const isTerracotta = activeScenario === "benefits";
  return (
    <div aria-hidden="true" className="relative flex h-full w-full items-center justify-center">
      <div className={`h-56 w-56 rounded-full blur-3xl transition-colors duration-700 ${isTerracotta ? "bg-terracotta/20" : "bg-sage/20"}`} />
      <div className="absolute h-44 w-44 animate-pulse rounded-full border border-sage/25 bg-gradient-to-br from-sage/15 via-white/40 to-terracotta/15 backdrop-blur-md" />
      <div className="absolute h-64 w-64 animate-[spin_22s_linear_infinite] rounded-full border border-dashed border-sage/20" />
      <div className="absolute h-72 w-72 animate-[spin_30s_linear_infinite_reverse] rounded-full border border-terracotta/15" />
    </div>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const emptySubscribe = () => () => {};

export default function SheelaCore3D({ activeScenario, isHovered = false }: SheelaCore3DProps) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  if (!mounted) {
    return <CoreFallback activeScenario={activeScenario} />;
  }

  return (
    <WebGLErrorBoundary fallback={<CoreFallback activeScenario={activeScenario} />}>
      <div className="relative h-full w-full">
        <Suspense fallback={<CoreFallback activeScenario={activeScenario} />}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.1, 6.7], fov: 38, near: 0.1, far: 30 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            className="h-full w-full"
          >
            <fog attach="fog" args={["#FAF8F5", 8, 14]} />
            <ambientLight intensity={0.72} color="#FFF8F2" />
            <directionalLight position={[4.5, 5.5, 6]} intensity={1.2} color="#FFF6EE" />
            <directionalLight position={[-5, 2, 4]} intensity={0.55} color="#D7ECE7" />
            <pointLight position={[-3.5, -2.5, 3.5]} intensity={0.7} color="#D95D39" />
            <pointLight position={[3.2, 2.8, 2.5]} intensity={0.75} color="#2E6F65" />
            <NeuralPulseScene activeScenario={activeScenario} isHovered={isHovered} />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
}
