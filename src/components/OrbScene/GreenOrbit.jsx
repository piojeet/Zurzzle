import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { greenPath, mats, sway } from './shared'

export default function GreenOrbit({ pointer }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    sway(ref.current, clock.elapsedTime, 0.23, 0.045)
    ref.current.position.set(pointer.current.x * -0.45, pointer.current.y * -0.45, 0)
  })
  return (
    <group ref={ref}>
      <mesh material={mats.green} castShadow receiveShadow>
        <tubeGeometry args={[greenPath, 240, 0.14, 32, true]} />
      </mesh>
    </group>
  )
}
