import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// A "neural" core: wireframe icosahedra wrapped in an orbiting point cloud.
const NeuralCore = () => {
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const cloud = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const n = 600;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(-1 + (2 * i) / n);
      const theta = Math.sqrt(n * Math.PI) * phi;
      const jitter = (Math.sin(i * 12.9898) * 43758.5453) % 1; // deterministic pseudo-random
      const r = 2.3 + jitter * 0.125;
      arr[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      arr[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outer.current) {
      outer.current.rotation.x = t * 0.15;
      outer.current.rotation.y = t * 0.2;
    }
    if (inner.current) {
      inner.current.rotation.x = -t * 0.3;
      inner.current.rotation.z = t * 0.25;
      const s = 1 + Math.sin(t * 2) * 0.05;
      inner.current.scale.set(s, s, s);
    }
    if (cloud.current) cloud.current.rotation.y = -t * 0.05;
  });

  return (
    <group>
      <Icosahedron args={[1.6, 1]} ref={outer}>
        <meshBasicMaterial color="#39FF14" wireframe transparent opacity={0.55} />
      </Icosahedron>
      <Icosahedron args={[0.8, 0]} ref={inner}>
        <meshBasicMaterial color="#00f3ff" wireframe />
      </Icosahedron>
      <points ref={cloud}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.035} color="#a855f7" transparent opacity={0.8} sizeAttenuation />
      </points>
    </group>
  );
};

const Hero3DModel = () => {
  return (
    <div style={{ width: "100%", height: "460px" }} aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
        <NeuralCore />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
};

export default Hero3DModel;
