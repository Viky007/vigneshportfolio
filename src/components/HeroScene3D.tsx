"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Deterministic Fibonacci sphere coordinates so node positions never shift
 * across renders and remain strictly pure.
 */
function generateSphereNodes(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }
  return points;
}

function TechSphereAssembly() {
  const rootRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const floatCubeRef = useRef<THREE.Mesh>(null);
  const floatOctaRef = useRef<THREE.Mesh>(null);
  const floatTetraRef = useRef<THREE.Mesh>(null);

  const { nodes, lineGeometry, particleGeometry } = useMemo(() => {
    const sphereNodes = generateSphereNodes(24, 1.48);

    // Connect nearby nodes to form a digital network lattice
    const lineVertices: number[] = [];
    for (let i = 0; i < sphereNodes.length; i++) {
      for (let j = i + 1; j < sphereNodes.length; j++) {
        if (sphereNodes[i].distanceTo(sphereNodes[j]) < 1.25) {
          lineVertices.push(
            sphereNodes[i].x,
            sphereNodes[i].y,
            sphereNodes[i].z,
            sphereNodes[j].x,
            sphereNodes[j].y,
            sphereNodes[j].z
          );
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(lineVertices, 3)
    );

    // Subtle ambient particle halo
    const haloCount = 60;
    const haloPositions = new Float32Array(haloCount * 3);
    for (let i = 0; i < haloCount; i++) {
      const t = (i / haloCount) * Math.PI * 2;
      const phi = Math.acos(1 - (2 * ((i * 7) % haloCount)) / haloCount);
      const radius = 1.9 + ((i % 5) * 0.14);
      haloPositions[i * 3] = radius * Math.sin(phi) * Math.cos(t * 2.3);
      haloPositions[i * 3 + 1] = radius * Math.cos(phi);
      haloPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(t * 2.3);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(haloPositions, 3)
    );

    return {
      nodes: sphereNodes,
      lineGeometry: lineGeo,
      particleGeometry: particleGeo,
    };
  }, []);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    const targetRotY = state.pointer.x * 0.35 + elapsed * 0.12;
    const targetRotX = -state.pointer.y * 0.25 + Math.sin(elapsed * 0.35) * 0.08;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3)
      );
      rootRef.current.position.y = Math.sin(elapsed * 0.9) * 0.08;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.14;
    }
    if (floatCubeRef.current) {
      floatCubeRef.current.position.y = 1.15 + Math.sin(elapsed * 1.1) * 0.12;
      floatCubeRef.current.rotation.x += delta * 0.35;
      floatCubeRef.current.rotation.y += delta * 0.4;
    }
    if (floatOctaRef.current) {
      floatOctaRef.current.position.y = -1.1 + Math.cos(elapsed * 1.0) * 0.12;
      floatOctaRef.current.rotation.y -= delta * 0.45;
      floatOctaRef.current.rotation.z += delta * 0.25;
    }
    if (floatTetraRef.current) {
      floatTetraRef.current.position.y = 0.2 + Math.sin(elapsed * 1.3 + 1) * 0.1;
      floatTetraRef.current.rotation.x -= delta * 0.3;
      floatTetraRef.current.rotation.z += delta * 0.35;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Inner digital technology core */}
      <mesh>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial
          color="#2563EB"
          roughness={0.25}
          metalness={0.35}
          transparent
          opacity={0.14}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.94, 1]} />
        <meshBasicMaterial color="#2563EB" wireframe transparent opacity={0.42} />
      </mesh>

      {/* Connected node lattice */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#3B82F6" transparent opacity={0.38} />
      </lineSegments>

      {/* Glowing network nodes */}
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[idx % 4 === 0 ? 0.055 : 0.036, 12, 12]} />
          <meshStandardMaterial
            color={idx % 4 === 0 ? "#2563EB" : "#60A5FA"}
            emissive="#2563EB"
            emissiveIntensity={idx % 4 === 0 ? 0.9 : 0.45}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Subtle rotating orbital rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[1.85, 0.012, 12, 96]} />
        <meshBasicMaterial color="#2563EB" transparent opacity={0.36} />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 3, -0.4, 0.4]}>
        <torusGeometry args={[2.12, 0.01, 12, 96]} />
        <meshBasicMaterial color="#60A5FA" transparent opacity={0.28} />
      </mesh>

      {/* Ambient glowing particles */}
      <points geometry={particleGeometry}>
        <pointsMaterial
          color="#3B82F6"
          size={0.04}
          transparent
          opacity={0.65}
          sizeAttenuation
        />
      </points>

      {/* Floating geometric accents */}
      <mesh ref={floatCubeRef} position={[-1.72, 1.15, 0.35]}>
        <boxGeometry args={[0.26, 0.26, 0.26]} />
        <meshStandardMaterial
          color="#2563EB"
          metalness={0.35}
          roughness={0.22}
        />
      </mesh>

      <mesh ref={floatOctaRef} position={[1.65, -1.1, 0.28]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial
          color="#1D4ED8"
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={floatTetraRef} position={[1.82, 0.2, -0.45]}>
        <tetrahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial
          color="#60A5FA"
          metalness={0.25}
          roughness={0.28}
        />
      </mesh>
    </group>
  );
}

export default function HeroScene3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      role="img"
      aria-label="Interactive 3D digital technology sphere visualization"
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 5, 5]} intensity={1.4} color="#FFFFFF" />
      <pointLight position={[-4, -3, 3]} intensity={0.9} color="#60A5FA" />
      <TechSphereAssembly />
    </Canvas>
  );
}
