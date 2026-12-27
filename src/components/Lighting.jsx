import { Environment, Lightformer } from '@react-three/drei'

export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <hemisphereLight args={['#ffffff', '#1a2540', 0.5]} />
      <directionalLight position={[-6, 9, 9]} intensity={1.7} castShadow
        shadow-mapSize={[2048, 2048]} shadow-bias={-0.0005} shadow-normalBias={0.03}
        shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} />
      <directionalLight position={[8, 2, -6]} intensity={1.4} color="#7f9dff" />
      <directionalLight position={[-8, -3, 2]} intensity={0.5} color="#bcd0ff" />
      {/* Studio softboxes generated locally: no HDR download */}
      <Environment resolution={256}>
        <Lightformer position={[-5, 6, 6]} scale={[5, 5, 1]} intensity={1.3} target={[0, 0, 0]} />
        <Lightformer position={[0, 9, 0]} scale={[10, 4, 1]} intensity={0.8} target={[0, 0, 0]} />
        <Lightformer position={[9, -1, 2]} scale={[2, 8, 1]} intensity={0.7} color="#8fa8ff" target={[0, 0, 0]} />
      </Environment>
    </>
  )
}
