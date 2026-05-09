import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'

export default function App() {
  return (
    <div className="w-screen h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 30] }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} />
        <mesh>
          <sphereGeometry args={[5, 32, 32]} />
          <meshStandardMaterial emissive="cyan" color="blue" />
        </mesh>
        <Stars />
        <OrbitControls />
      </Canvas>
    </div>
  )
}
