import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { greenPath, mats, sway } from './shared'

// Both ride opposite ends of the green ring, matching the reference at t = 0
function Satellite({ start, radius, material, pointer, children }) {
  const rig = useRef(), ball = useRef()
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    sway(rig.current, t, 0.23, 0.045) // same motion as GreenOrbit
    rig.current.position.set(pointer.current.x * -0.45, pointer.current.y * -0.45, 0)
    const p = greenPath.getPoint((start + t * 0.035) % 1, ball.current.position)
    p.setLength(p.length() + 0.14) // 0.14 = green tube radius
    ball.current.rotation.y += dt * 0.6
  })
  return (
    <group ref={rig}>
      <mesh ref={ball} material={material} castShadow>
        <sphereGeometry args={[radius, 48, 48]} />
        {children}
      </mesh>
    </group>
  )
}

export default function OrbitingSpheres({ pointer }) {
  return (
    <>
      <Satellite pointer={pointer} start={0.5} radius={0.81} material={mats.green}>
        <pointLight color="#c8ff30" intensity={1} distance={5} />
      </Satellite>
      <Satellite pointer={pointer} start={0} radius={0.65} material={mats.navy} />
    </>
  )
}
