"use client";

import React, { Component, Suspense, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface CareContinuity3DProps {
  isHovered?: boolean;
}

function CareLoopScene({ isHovered = false }: CareContinuity3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pulse1Ref = useRef<THREE.Mesh>(null);
  const pulse2Ref = useRef<THREE.Mesh>(null);
  const pulse3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const clampedDelta = Math.min(delta, 0.05);
    const speed = isHovered ? 1.45 : 0.95;

    if (groupRef.current) {
      const targetX = -state.pointer.y * 0.25 + 0.18;
      const targetY = state.pointer.x * 0.3;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        clampedDelta * 3
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        clampedDelta * 3
      );
      groupRef.current.rotation.z += clampedDelta * 0.12 * speed;
    }

    // Glowing data pulses traveling along the interlocking care loops
    if (pulse1Ref.current) {
      const a = t * 1.15 * speed;
      pulse1Ref.current.position.set(
        Math.cos(a) * 1.55 - 0.35,
        Math.sin(a) * 1.55,
        0.15
      );
    }

    if (pulse2Ref.current) {
      const b = -t * 0.95 * speed + Math.PI * 0.5;
      pulse2Ref.current.position.set(
        Math.cos(b) * 1.55 + 0.35,
        Math.sin(b) * 0.78,
        Math.sin(b) * 1.35
      );
    }

    if (pulse3Ref.current) {
      const c = t * 1.35 * speed + Math.PI;
      pulse3Ref.current.position.set(
        Math.cos(c) * 1.55 - 0.35,
        Math.sin(c) * 1.55,
        -0.12
      );
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.3}>
        {/* Ring 1: Clinical Sage */}
        <mesh position={[-0.35, 0, 0]} rotation={[0.15, 0.2, 0]}>
          <torusGeometry args={[1.55, 0.045, 24, 100]} />
          <meshStandardMaterial
            color="#2E6F65"
            emissive="#1E5149"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>

        {/* Ring 2: Terracotta Coral (Interlocking) */}
        <mesh position={[0.35, 0, 0]} rotation={[1.05, -0.25, 0]}>
          <torusGeometry args={[1.55, 0.042, 24, 100]} />
          <meshStandardMaterial
            color="#D95D39"
            emissive="#A83E20"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>

        {/* Traveling Data Pulses */}
        <mesh ref={pulse1Ref}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial
            color="#EBF3F1"
            emissive="#2E6F65"
            emissiveIntensity={1.6}
          />
        </mesh>

        <mesh ref={pulse2Ref}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial
            color="#FFF5F0"
            emissive="#D95D39"
            emissiveIntensity={1.6}
          />
        </mesh>

        <mesh ref={pulse3Ref}>
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#4EA193"
            emissiveIntensity={1.4}
          />
        </mesh>
      </Float>
    </group>
  );
}

function CareLoopFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="relative flex items-center justify-center">
        <div className="h-44 w-44 animate-[spin_20s_linear_infinite] rounded-full border-2 border-sage/35" />
        <div className="absolute h-44 w-44 translate-x-6 animate-[spin_16s_linear_infinite_reverse] rounded-full border-2 border-terracotta/35" />
      </div>
    </div>
  );
}

class CareWebGLErrorBoundary extends Component<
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
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const emptySubscribe = () => () => {};

export default function CareContinuity3D({
  isHovered = false,
}: CareContinuity3DProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return <CareLoopFallback />;
  }

  return (
    <CareWebGLErrorBoundary fallback={<CareLoopFallback />}>
      <div className="h-full w-full">
        <Suspense fallback={<CareLoopFallback />}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 5.8], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            className="h-full w-full"
          >
            <ambientLight intensity={0.9} />
            <directionalLight position={[4, 5, 5]} intensity={1.3} color="#FFF9F4" />
            <pointLight position={[-4, -2, 3]} intensity={0.85} color="#2E6F65" />
            <pointLight position={[4, 2, -2]} intensity={0.85} color="#D95D39" />
            <CareLoopScene isHovered={isHovered} />
          </Canvas>
        </Suspense>
      </div>
    </CareWebGLErrorBoundary>
  );
}
