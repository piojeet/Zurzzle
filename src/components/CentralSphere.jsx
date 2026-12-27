import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { mats } from './shared'

export default function CentralSphere({ pointer }) {
  const ref = useRef()
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, m = ref.current
    m.rotation.y += dt * 0.15
    m.position.set(pointer.current.x * 0.12, pointer.current.y * 0.12 + Math.sin(t * 0.9) * 0.08, 0)
    m.scale.setScalar(1 + Math.sin(t * 1.4) * 0.012)
    mats.green.emissiveIntensity = 0.11 + (Math.sin(t * 1.4) + 1) * 0.012
  })
  return (
    <mesh ref={ref} material={mats.green} castShadow receiveShadow>
      <sphereGeometry args={[2.54, 96, 96]} />
    </mesh>
  )
}
