import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

/** MOTION: refined wireframe icosahedron + inner emissive core + structured orbital rings.
 *  Reacts to pointer (uMouse parallax) and continuously rotates. */

const Core = ({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) => {
  const groupRef = useRef<THREE.Group>(null);
  const outerWire = useRef<THREE.Mesh>(null);
  const innerWire = useRef<THREE.Mesh>(null);
  const coreMesh = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const points = useRef<THREE.Points>(null);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const px = pointer.current.x;
    const py = pointer.current.y;

    if (groupRef.current) {
      // Smooth pointer follow for the whole group
      groupRef.current.rotation.x += (py * 0.2 - groupRef.current.rotation.x) * 0.015;
      groupRef.current.rotation.y += (px * 0.2 - groupRef.current.rotation.y) * 0.015;
    }

    if (outerWire.current) {
      outerWire.current.rotation.x += dt * 0.03;
      outerWire.current.rotation.y += dt * 0.05;
    }
    if (innerWire.current) {
      innerWire.current.rotation.x -= dt * 0.04;
      innerWire.current.rotation.y += dt * 0.02;
    }
    if (coreMesh.current) {
      const s = 1 + Math.sin(t * 1.2) * 0.025;
      coreMesh.current.scale.setScalar(s);
    }
    if (ring1.current) {
      ring1.current.rotation.z = t * 0.12;
    }
    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.08;
      ring2.current.rotation.x = Math.PI * 0.35;
    }
    if (points.current) {
      points.current.rotation.y = t * 0.04;
    }
  });

  // Structured orbital particles — more deliberate than random scatter
  const particleData = useMemo(() => {
    const count = 350;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Distribute in thin shells for structure
      const shell = Math.random() < 0.6 ? 2.0 + Math.random() * 0.3 : 2.8 + Math.random() * 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = shell * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = shell * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = shell * Math.cos(phi);
      sizes[i] = 0.008 + Math.random() * 0.012;
    }
    return { positions, sizes, count };
  }, []);

  return (
    <group ref={groupRef}>
      {/* Outer wireframe — primary structure */}
      <mesh ref={outerWire}>
        <icosahedronGeometry args={[1.6, 2]} />
        <meshBasicMaterial
          color="#9b6bff"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Inner wireframe — secondary depth layer */}
      <mesh ref={innerWire}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial
          color="#7a4bff"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      {/* Emissive core */}
      <mesh ref={coreMesh}>
        <icosahedronGeometry args={[0.75, 2]} />
        <meshStandardMaterial
          color="#6a35e0"
          emissive="#8b5cf6"
          emissiveIntensity={0.9}
          roughness={0.3}
          metalness={0.7}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Deep inner glow */}
      <mesh>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshBasicMaterial color="#b794f6" transparent opacity={0.12} />
      </mesh>

      {/* Orbital ring 1 */}
      <mesh ref={ring1}>
        <torusGeometry args={[2.0, 0.004, 8, 128]} />
        <meshBasicMaterial color="#a07bff" transparent opacity={0.2} />
      </mesh>

      {/* Orbital ring 2 — tilted */}
      <mesh ref={ring2}>
        <torusGeometry args={[2.4, 0.003, 8, 128]} />
        <meshBasicMaterial color="#8b6bff" transparent opacity={0.12} />
      </mesh>

      {/* Structured particles */}
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleData.count}
            array={particleData.positions}
            itemSize={3}
            args={[particleData.positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#c4a8ff"
          size={0.014}
          sizeAttenuation
          transparent
          opacity={0.55}
        />
      </points>
    </group>
  );
};

const CoreScene = () => {
  const pointer = useRef({ x: 0, y: 0 });
  const onMove = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    pointer.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.current.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <div className="absolute inset-0" onPointerMove={onMove}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.5], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.25} />
        <pointLight position={[3, 3, 4]} intensity={0.8} color="#9b6bff" />
        <pointLight position={[-4, -2, 3]} intensity={0.35} color="#5b2bff" />
        <pointLight position={[0, -3, 2]} intensity={0.2} color="#7c3aed" />
        <Core pointer={pointer} />
      </Canvas>
    </div>
  );
};
export default CoreScene;
