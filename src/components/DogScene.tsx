import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { Suspense } from "react"
import DogModel from "./Dogmodel"
import Loader from "./Loader"

export default function DogScene({ height = 400 }: { height?: number }) {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 5], fov: 50 }}
      style={{ height: `${height}px`, width: "100%" }}
    >
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 2]} />

      <Suspense fallback={<Loader />}>
        <DogModel />
        <Environment preset="sunset" />
      </Suspense>

      <OrbitControls enableZoom={false} />
    </Canvas>
  )
}