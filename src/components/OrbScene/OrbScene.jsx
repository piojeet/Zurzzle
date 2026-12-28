'use client'

import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'
import CentralSphere from './CentralSphere'
import SilverOrbit from './SilverOrbit'
import GreenOrbit from './GreenOrbit'
import OrbitingSpheres from './OrbitingSpheres'
import FloatingCubes from './FloatingCubes'
import Lighting from './Lighting'
import CameraController from './CameraController'
import Effects from './Effects'

function Composition() {
  const group = useRef()
  const target = useRef({ x: 0, y: 0 }), pointer = useRef({ x: 0, y: 0 })
  const el = useThree((s) => s.gl.domElement)

  useEffect(() => {
    const move = (e) => {
      if (e.pointerType !== 'mouse' || e.buttons) return
      const r = el.getBoundingClientRect()
      target.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: 1 - ((e.clientY - r.top) / r.height) * 2 }
    }
    const leave = () => { target.current = { x: 0, y: 0 } }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [el])

  useFrame((_, dt) => {
    const p = pointer.current
    p.x = MathUtils.damp(p.x, target.current.x, 3, dt)
    p.y = MathUtils.damp(p.y, target.current.y, 3, dt)
    group.current.rotation.set(-p.y * 0.14, p.x * 0.18, 0)
  })

  return (
    <group ref={group}>
      <CentralSphere pointer={pointer} />
      <SilverOrbit pointer={pointer} />
      <GreenOrbit pointer={pointer} />
      <OrbitingSpheres pointer={pointer} />
      <FloatingCubes pointer={pointer} />
    </group>
  )
}

export default function OrbScene() {
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)')
    const update = () => setMobile(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return (
    <Canvas shadows gl={{ alpha: true }} onCreated={({ gl }) => gl.setClearColor(0x000000, 0)} dpr={[1, mobile ? 1.5 : 2]} camera={{ fov: 14, position: [0, 0, 54] }}>
      <Lighting />
      <Composition />
      <CameraController />
      <Effects mobile={mobile} />
    </Canvas>
  )
}
