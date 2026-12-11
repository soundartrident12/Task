"use client";

import React, {
  Component,
  Suspense,
  useRef,
  useSyncExternalStore,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface QurHealthNetwork3DProps {
  activeNode?: number;
  reducedMotion?: boolean;
  onNodeHover?: (node: number | null) => void;
}

const NODE_POSITIONS: [number, number, number][] = [
  [0, 1.92, 0.18],
  [1.82, 0.62, 0.1],
  [1.1, -1.52, 0.18],
  [-1.1, -1.52, -0.05],
  [-1.82, 0.62, 0.2],
];

const NODE_COLORS = ["#2E6F65", "#D95D39", "#2E6F65", "#D95D39", "#2E6F65"];

function NetworkNode({
  index,
  position,
  active,
  reducedMotion,
  onHover,
}: {
  index: number;
  position: [number, number, number];
  active: boolean;
  reducedMotion: boolean;
  onHover?: (node: number | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;

    const targetScale = active ? 1.35 : 1;
    const nextScale = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      targetScale + Math.sin(state.clock.elapsedTime * 1.8 + index) * 0.04,
      Math.min(delta * 6, 1)
    );
    groupRef.current.scale.setScalar(nextScale);
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover?.(index);
      }}
      onPointerOut={() => onHover?.(null)}
    >
      <mesh>
        <sphereGeometry args={[active ? 0.13 : 0.095, 20, 20]} />
        <meshStandardMaterial
          color={NODE_COLORS[index]}
          emissive={NODE_COLORS[index]}
          emissiveIntensity={active ? 1.8 : 0.85}
          roughness={0.25}
          metalness={0.1}
        />
      </mesh>
      <mesh scale={active ? 2.6 : 1.8}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial
          color={NODE_COLORS[index]}
          transparent
          opacity={active ? 0.12 : 0.06}
        />
      </mesh>
    </group>
  );
}

function NetworkScene({
  activeNode = 0,
  reducedMotion = false,
  onNodeHover,
}: QurHealthNetwork3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireCoreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const clampedDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    if (rootRef.current) {
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -state.pointer.y * 0.16,
        clampedDelta * 2.5
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        state.pointer.x * 0.22,
        clampedDelta * 2.5
      );
    }

    if (coreRef.current) {
      const breath = 1 + Math.sin(elapsed * 1.55) * 0.045;
      coreRef.current.scale.setScalar(breath);
      coreRef.current.rotation.y += clampedDelta * 0.22;
      coreRef.current.rotation.z += clampedDelta * 0.08;
    }

    if (wireCoreRef.current) {
      wireCoreRef.current.rotation.y -= clampedDelta * 0.34;
      wireCoreRef.current.rotation.x += clampedDelta * 0.16;
      wireCoreRef.current.scale.setScalar(1 + Math.cos(elapsed * 1.9) * 0.055);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += clampedDelta * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= clampedDelta * 0.16;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += clampedDelta * 0.3;
    }
  });

  return (
    <group ref={rootRef}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.92, 5]} />
        <MeshDistortMaterial
          color="#2E6F65"
          emissive="#1E5149"
          emissiveIntensity={0.65}
          roughness={0.2}
          metalness={0.12}
          transparent
          opacity={0.88}
          distort={0.28}
          speed={reducedMotion ? 0 : 1.5}
        />
      </mesh>

      <mesh ref={wireCoreRef} scale={0.68}>
        <icosahedronGeometry args={[0.92, 2]} />
        <meshStandardMaterial
          color="#FAF8F5"
          emissive="#D95D39"
          emissiveIntensity={0.8}
          wireframe
          transparent
          opacity={0.68}
        />
      </mesh>

      <group rotation={[0.78, 0.18, 0.12]}>
        <group ref={ring1Ref}>
          <mesh>
            <torusGeometry args={[1.48, 0.014, 14, 96]} />
            <meshStandardMaterial
              color="#2E6F65"
              emissive="#2E6F65"
              emissiveIntensity={0.75}
              transparent
              opacity={0.72}
            />
          </mesh>
        </group>
      </group>

      <group rotation={[-0.66, -0.44, 0.55]}>
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[1.86, 0.012, 14, 96]} />
            <meshStandardMaterial
              color="#D95D39"
              emissive="#D95D39"
              emissiveIntensity={0.65}
              transparent
              opacity={0.62}
            />
          </mesh>
        </group>
      </group>

      <group rotation={[0.3, 0.86, -0.48]}>
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[2.18, 0.01, 14, 96]} />
            <meshStandardMaterial
              color="#6B9A91"
              emissive="#2E6F65"
              emissiveIntensity={0.55}
              transparent
              opacity={0.45}
            />
          </mesh>
        </group>
      </group>

      <group>
        {NODE_POSITIONS.map((position, index) => (
          <Line
            key={`connection-${index}`}
            points={[[0, 0, 0], position]}
            color={index === activeNode ? "#D95D39" : "#6B9A91"}
            transparent
            opacity={index === activeNode ? 0.58 : 0.24}
            lineWidth={index === activeNode ? 1.1 : 0.65}
          />
        ))}
      </group>

      {NODE_POSITIONS.map((position, index) => (
        <NetworkNode
          key={`node-${index}`}
          index={index}
          position={position}
          active={activeNode === index}
          reducedMotion={reducedMotion}
          onHover={onNodeHover}
        />
      ))}

      <Sparkles
        count={34}
        scale={5.5}
        size={1.7}
        speed={reducedMotion ? 0 : 0.24}
        opacity={0.4}
        color="#2E6F65"
      />
    </group>
  );
}

function NetworkFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="h-56 w-56 rounded-full bg-sage/15 blur-3xl" />
      <div className="absolute h-44 w-44 rounded-full border border-sage/35 bg-sage/10" />
      <div className="absolute h-56 w-56 rounded-full border border-dashed border-terracotta/25" />
      <div className="absolute h-72 w-72 rounded-full border border-sage/20" />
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
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

const emptySubscribe = () => () => {};

export default function QurHealthNetwork3D(props: QurHealthNetwork3DProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) return <NetworkFallback />;

  return (
    <WebGLErrorBoundary fallback={<NetworkFallback />}>
      <div className="h-full w-full">
        <Suspense fallback={<NetworkFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.4], fov: 43 }}
            frameloop={props.reducedMotion ? "demand" : "always"}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            className="h-full w-full"
          >
            <ambientLight intensity={0.82} />
            <directionalLight
              position={[4, 5, 5]}
              intensity={1.25}
              color="#FFF9F4"
            />
            <pointLight position={[-4, -3, 3]} intensity={0.95} color="#2E6F65" />
            <pointLight position={[3, 4, -2]} intensity={0.75} color="#D95D39" />
            <NetworkScene {...props} />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
}
