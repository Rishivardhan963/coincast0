import { Canvas } from "@react-three/fiber";

export default function SimpleDither() {
  return (
    <Canvas style={{ width: "100%", height: "100%" }}>
      <color attach="background" args={["#1a1a1a"]} />
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
    </Canvas>
  );
} 