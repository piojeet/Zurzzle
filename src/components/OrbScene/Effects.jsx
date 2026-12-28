import { EffectComposer, Bloom, N8AO } from '@react-three/postprocessing'

export default function Effects({ mobile }) {
  return (
    <EffectComposer multisampling={mobile ? 0 : 4}>
      {!mobile && <N8AO aoRadius={1.2} intensity={1.5} distanceFalloff={1} />}
      <Bloom mipmapBlur intensity={0.15} luminanceThreshold={0.9} luminanceSmoothing={0.2} />
    </EffectComposer>
  )
}
