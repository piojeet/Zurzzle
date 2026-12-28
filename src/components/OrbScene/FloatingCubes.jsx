import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { mats } from './shared'

function Cube({ position: [x, y, z], rotation: [rx, ry, rz], size, material, phase, drift, pointer }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + phase, m = ref.current
    m.position.set(x + pointer.current.x * drift, y + pointer.current.y * drift + Math.sin(t * 0.8) * 0.18, z)
    m.rotation.set(rx + Math.sin(t * 0.5) * 0.18, ry + t * 0.08, rz + Math.sin(t * 0.37) * 0.14)
  })
  return <RoundedBox ref={ref} args={[size, size, size]} radius={0.2} smoothness={8} material={material} castShadow />
}

export default function FloatingCubes({ pointer }) {
  return (
    <>
      <Cube pointer={pointer} position={[-4.5, 3.75, 0]} rotation={[0.4, 0.65, -0.05]} size={1.55} material={mats.white} phase={0} drift={0.5} />
      <Cube pointer={pointer} position={[4.7, -3.9, 0]} rotation={[0.42, 0.62, 0.02]} size={1.85} material={mats.navy} phase={2.6} drift={-0.35} />
    </>
  )
}
