import { useGLTF } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useRef, useState } from "react"
import { Group } from "three"

export default function DogModel() {
  const { scene } = useGLTF("src\\assets\\dog.glb")
  const ref = useRef<Group>(null)

  const [time, setTime] = useState(0)

  useFrame((state, delta) => {
    if (!ref.current) return

    setTime((t) => t + delta)

    // giro rápido al inicio
    if (time < 0.7) {
      ref.current.rotation.y += 0.08
    } else {
      // giro lento después
      ref.current.rotation.y += 0.002
    }
  })

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={0.5}
      position={[0, -1, 0]}
    />
  )
}


