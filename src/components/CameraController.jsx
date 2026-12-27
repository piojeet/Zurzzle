import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import gsap from 'gsap'

const HOME = { x: 0, y: 0, z: 54 }

export default function CameraController() {
  const controls = useRef()
  const { camera, gl, size } = useThree()

  useEffect(() => { // fit narrow screens
    camera.zoom = Math.min(1, size.width / size.height)
    camera.updateProjectionMatrix()
  }, [camera, size])

  useEffect(() => {
    let tween
    const stop = () => tween?.kill()
    const fly = () => {
      stop()
      tween = gsap.to(camera.position, { ...HOME, duration: 1.2, ease: 'power3.inOut', onUpdate: () => controls.current?.update() })
    }
    const el = gl.domElement
    el.addEventListener('dblclick', fly) // also double-tap in most mobile browsers
    el.addEventListener('pointerdown', stop)
    camera.position.set(9, 4, 62) // cinematic intro
    fly()
    return () => { stop(); el.removeEventListener('dblclick', fly); el.removeEventListener('pointerdown', stop) }
  }, [camera, gl])

  return (
    <OrbitControls
      ref={controls}
      enablePan={false}
      enableZoom={false}
      enableDamping
      dampingFactor={0.07}
      minDistance={38}
      maxDistance={80}
    />
  )
}
