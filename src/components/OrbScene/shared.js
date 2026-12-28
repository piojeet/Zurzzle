import * as THREE from 'three'

export class Ellipse extends THREE.Curve {
  constructor(a, b, depth, angle) {
    super()
    Object.assign(this, { a, b, depth, angle: THREE.MathUtils.degToRad(angle) })
  }
  getPoint(u, out = new THREE.Vector3()) {
    const t = u * Math.PI * 2
    const x = this.a * Math.cos(t), y = this.b * Math.sin(t)
    const c = Math.cos(this.angle), s = Math.sin(this.angle)
    return out.set(x * c - y * s, x * s + y * c, this.depth * Math.sin(t))
  }
}
export const silverPath = new Ellipse(4.15, 1.8, 3, -23)
export const greenPath = new Ellipse(4.95, 1.8, 4.6, 40)

const gloss = (color, o) => new THREE.MeshPhysicalMaterial({ color, clearcoat: 0.4, clearcoatRoughness: 0.3, specularIntensity: 0.6, ...o })
export const mats = {
  green: gloss('#A7E600', { roughness: 0.42, metalness: 0.2, emissive: '#A7E600', emissiveIntensity: 0.11 }),
  silver: gloss('#d8d8d4', { roughness: 0.36, metalness: 0.7 }),
  white: gloss('#e4e3dc', { roughness: 0.42, metalness: 0.2 }),
  navy: gloss('#111a30', { roughness: 0.3, metalness: 0.55 }),
}

// Sway (not a full spin) keeps the reference composition while the ring feels alive
export function sway(obj, t, speed, amount) {
  obj.rotation.z = Math.sin(t * speed) * amount
  obj.rotation.x = Math.sin(t * speed * 0.7) * amount * 0.8
  obj.rotation.y = Math.sin(t * speed * 0.5) * amount
}
