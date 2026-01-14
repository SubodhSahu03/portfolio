import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export default function Experience() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <mesh rotation={[0.4, 0.2, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#4f46e5" />
      </mesh>

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}
