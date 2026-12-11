"use client";

import React, { Component, Suspense, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

export type VoiceState = "speaking" | "listening";

interface VoiceAssistant3DProps {
  voiceState: VoiceState;
  isHovered?: boolean;
}

function AcousticOrbScene({
  voiceState,
  isHovered = false,
}: VoiceAssistant3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const matRef = useRef<{
    color: THREE.Color;
    emissive: THREE.Color;
    distort: number;
    speed: number;
  } | null>(null);

  const isSpeaking = voiceState === "speaking";

  const targetCoreColor = useMemo(
    () => new THREE.Color(isSpeaking ? "#D95D39" : "#2E6F65"),
    [isSpeaking]
  );
  const targetEmissiveColor = useMemo(
    () => new THREE.Color(isSpeaking ? "#A83E20" : "#1E5149"),
    [isSpeaking]
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const clampedDelta = Math.min(delta, 0.05);
    const activityMult = (isSpeaking ? 1.45 : 0.95) * (isHovered ? 1.2 : 1.0);

    // Cursor parallax tilt
    if (rootRef.current) {
      const targetRotX = -state.pointer.y * 0.24;
      const targetRotY = state.pointer.x * 0.3;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        clampedDelta * 3.5
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        clampedDelta * 3.5
      );
    }

    // Sound-reactive morphing sphere pulse
    if (sphereRef.current) {
      const pulse =
        1 +
        Math.sin(t * (isSpeaking ? 4.2 : 2.0)) * (isSpeaking ? 0.065 : 0.035);
      sphereRef.current.scale.setScalar(pulse);
      sphereRef.current.rotation.y += clampedDelta * 0.25 * activityMult;
    }

    // Outer wireframe Icosahedron halo
    if (haloRef.current) {
      const haloScale = 1 + Math.cos(t * (isSpeaking ? 3.5 : 1.6)) * 0.04;
      haloRef.current.scale.setScalar(haloScale);
      haloRef.current.rotation.y -= clampedDelta * 0.2 * activityMult;
      haloRef.current.rotation.x += clampedDelta * 0.12;
    }

    // Smooth material transitions
    if (matRef.current) {
      matRef.current.color.lerp(targetCoreColor, clampedDelta * 4);
      matRef.current.emissive.lerp(targetEmissiveColor, clampedDelta * 4);
      matRef.current.distort = THREE.MathUtils.lerp(
        matRef.current.distort,
        isSpeaking ? 0.42 : 0.24,
        clampedDelta * 4
      );
      matRef.current.speed = THREE.MathUtils.lerp(
        matRef.current.speed,
        isSpeaking ? 3.4 : 1.6,
        clampedDelta * 4
      );
    }

    // 3 concentric rotating acoustic rings
    if (ring1Ref.current) {
      const s1 = 1 + Math.sin(t * (isSpeaking ? 3.8 : 1.8)) * 0.05;
      ring1Ref.current.scale.setScalar(s1);
      ring1Ref.current.rotation.z += clampedDelta * 0.55 * activityMult;
    }
    if (ring2Ref.current) {
      const s2 = 1 + Math.sin(t * (isSpeaking ? 3.2 : 1.5) + 1.2) * 0.055;
      ring2Ref.current.scale.setScalar(s2);
      ring2Ref.current.rotation.z -= clampedDelta * 0.42 * activityMult;
    }
    if (ring3Ref.current) {
      const s3 = 1 + Math.sin(t * (isSpeaking ? 2.8 : 1.3) + 2.4) * 0.06;
      ring3Ref.current.scale.setScalar(s3);
      ring3Ref.current.rotation.z += clampedDelta * 0.35 * activityMult;
    }
  });

  return (
    <group ref={rootRef}>
      <Float speed={1.5} rotationIntensity={0.16} floatIntensity={0.32}>
        {/* Sound-Reactive Morphing Sphere */}
        <mesh ref={sphereRef}>
          <sphereGeometry args={[1.1, 48, 48]} />
          <MeshDistortMaterial
            ref={(mat) => {
              matRef.current = mat as unknown as {
                color: THREE.Color;
                emissive: THREE.Color;
                distort: number;
                speed: number;
              };
            }}
            color="#D95D39"
            emissive="#A83E20"
            emissiveIntensity={0.45}
            roughness={0.2}
            metalness={0.15}
            transparent
            opacity={0.82}
            distort={0.38}
            speed={2.8}
          />
        </mesh>

        {/* Outer Wireframe Icosahedron Halo */}
        <mesh ref={haloRef}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshStandardMaterial
            color="#2E6F65"
            emissive="#2E6F65"
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>
      </Float>

      {/* 3 Concentric Rotating Acoustic Rings */}
      <mesh ref={ring1Ref} rotation={[1.0, 0.25, 0]}>
        <torusGeometry args={[1.85, 0.018, 16, 100]} />
        <meshStandardMaterial
          color="#2E6F65"
          emissive="#2E6F65"
          emissiveIntensity={0.55}
          transparent
          opacity={0.65}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-0.85, 0.45, 0.3]}>
        <torusGeometry args={[2.18, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#D95D39"
          emissive="#D95D39"
          emissiveIntensity={0.55}
          transparent
          opacity={0.6}
        />
      </mesh>

      <mesh ref={ring3Ref} rotation={[0.4, -0.9, 0.5]}>
        <torusGeometry args={[2.5, 0.012, 16, 100]} />
        <meshStandardMaterial
          color="#2E6F65"
          emissive="#4EA193"
          emissiveIntensity={0.45}
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  );
}

function AcousticFallback({ voiceState }: { voiceState: VoiceState }) {
  const isSpeaking = voiceState === "speaking";
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div
        className={`h-52 w-52 rounded-full blur-2xl transition-colors duration-500 ${
          isSpeaking ? "bg-terracotta/25" : "bg-sage/25"
        }`}
      />
      <div className="absolute h-44 w-44 animate-pulse rounded-full border-2 border-sage/35" />
      <div className="absolute h-64 w-64 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-terracotta/30" />
    </div>
  );
}

class VoiceWebGLErrorBoundary extends Component<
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

export default function VoiceAssistant3D({
  voiceState,
  isHovered = false,
}: VoiceAssistant3DProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return <AcousticFallback voiceState={voiceState} />;
  }

  return (
    <VoiceWebGLErrorBoundary fallback={<AcousticFallback voiceState={voiceState} />}>
      <div className="h-full w-full">
        <Suspense fallback={<AcousticFallback voiceState={voiceState} />}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 6.1], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            className="h-full w-full"
          >
            <ambientLight intensity={0.9} />
            <directionalLight position={[4, 5, 5]} intensity={1.35} color="#FFF9F4" />
            <pointLight position={[-4, -2, 3]} intensity={0.9} color="#2E6F65" />
            <pointLight position={[4, 2, -2]} intensity={0.9} color="#D95D39" />
            <AcousticOrbScene voiceState={voiceState} isHovered={isHovered} />
          </Canvas>
        </Suspense>
      </div>
    </VoiceWebGLErrorBoundary>
  );
}
