import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { silverPath, mats, sway } from './shared'

export default function SilverOrbit({ pointer }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    sway(ref.current, clock.elapsedTime, 0.32, 0.055)
    ref.current.position.set(pointer.current.x * 0.3, pointer.current.y * 0.3, 0)
  })
  return (
    <group ref={ref}>
      <mesh material={mats.silver} castShadow receiveShadow>
        <tubeGeometry args={[silverPath, 240, 0.27, 32, true]} />
      </mesh>
    </group>
  )
}
