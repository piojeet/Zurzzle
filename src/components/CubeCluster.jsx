'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export default function CubeCluster() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    // Settings
    const SIZE = 0.8, RADIUS2 = 9, SPIN = 0.22;

    // alpha: true -> set body background to anything you like
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'display:block;touch-action:pan-y';
    const events = new AbortController(); // removes window listeners on unmount
    const { signal } = events;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.z = 21;

    scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.22;
    scene.add(new THREE.HemisphereLight('#ffffff', '#4a5210', 1.1));
    const sun = new THREE.DirectionalLight('#ffffff', 1.7);
    sun.position.set(-4, 5, 7);
    scene.add(sun);

    // Face texture: soft darker centre, thin bright lines near the edges (colours live here)
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#c9da2c'; g.fillRect(0, 0, 256, 256);
    const shade = g.createRadialGradient(128, 128, 10, 128, 128, 130);
    shade.addColorStop(0, '#bfd022'); shade.addColorStop(1, '#cfe02f');
    g.fillStyle = shade; g.fillRect(40, 40, 176, 176);
    for (let i = 0; i < 2500; i++) { // fine grain
      g.fillStyle = i % 2 ? 'rgba(255,255,120,.06)' : 'rgba(60,70,0,.06)';
      g.fillRect(46 + Math.random() * 162, 46 + Math.random() * 162, 2, 2);
    }
    const line = (inset, width, style) => {
      g.lineWidth = width; g.strokeStyle = style;
      g.beginPath(); g.roundRect(inset, inset, 256 - inset * 2, 256 - inset * 2, 14); g.stroke();
    };
    line(38, 9, '#f4ff8a');               // main shine line
    line(30, 2, 'rgba(240,255,130,.55)');
    line(16, 2, 'rgba(240,255,130,.35)');
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;

    // Grid points that fall inside a sphere give the rounded cluster shape
    const points = [], steps = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
    for (const x of steps) for (const y of steps) for (const z of steps)
      if (x*x + y*y + z*z <= RADIUS2) points.push(new THREE.Vector3(x, y, z));

    // Flat per-face UVs, so the lines sit exactly along each cube face
    const geometry = new RoundedBoxGeometry(SIZE, SIZE, SIZE, 5, 0.13);
    const pos = geometry.attributes.position, uv = geometry.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const axis = Math.floor(i / (pos.count / 6) / 2); // face order: ±x, ±y, ±z
      const v = [pos.getX(i), pos.getY(i), pos.getZ(i)];
      v.splice(axis, 1);
      uv.setXY(i, v[0] / SIZE + 0.5, v[1] / SIZE + 0.5);
    }

    const mesh = new THREE.InstancedMesh(
      geometry,
      new THREE.MeshPhysicalMaterial({
        map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.12,
        roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.18
      }),
      points.length
    );
    const white = new THREE.Color(1, 1, 1), glow = new THREE.Color(1.25, 1.3, 2.2);
    const dummy = new THREE.Object3D(), color = new THREE.Color();
    const hover = new Float32Array(points.length); // 0..1 per cube
    points.forEach((p, i) => {
      dummy.position.copy(p); dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, white);
    });
    mesh.computeBoundingSphere();
    const cluster = new THREE.Group();
    cluster.add(mesh);
    scene.add(cluster);

    const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(9, 9);
    const el = renderer.domElement;
    const track = e => {
      const rect = el.getBoundingClientRect();
      mouse.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
    };
    el.addEventListener('pointermove', track);
    el.addEventListener('pointerdown', track);
    el.addEventListener('pointerleave', () => {
      mouse.set(9, 9);
      el.style.cursor = 'default';
    });

    function resize() {
      const rect = mount.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);
      el.style.width = `${width}px`;
      el.style.height = `${height}px`;
      camera.aspect = width / height;
      camera.zoom = 1;
      camera.updateProjectionMatrix();
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    window.addEventListener('resize', resize, { signal });
    resize();

    // Hold a cube: it stays put while the rest keep rotating; release: it flies home
    let held = null;
    const holdMatrix = new THREE.Matrix4(), local = new THREE.Matrix4();
    const off = points.map(() => ({ k: 0, p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3() }));
    const home = new THREE.Quaternion();

    el.addEventListener('pointerdown', e => {
      track(e);
      ray.setFromCamera(mouse, camera);
      const id = ray.intersectObject(mesh)[0]?.instanceId;
      if (id === undefined || !e.isPrimary || e.button !== 0) return;
      held = id;
      mesh.getMatrixAt(id, holdMatrix);
      holdMatrix.premultiply(cluster.matrixWorld); // frozen world pose
      el.style.cursor = 'grabbing';
      el.setPointerCapture(e.pointerId);
    });

    function release(e) {
      if (held === null || !e.isPrimary) return;
      held = null;
      el.style.cursor = 'grab';
      if (e.pointerType === 'touch') mouse.set(9, 9);
    }
    window.addEventListener('pointerup', release, { signal });
    window.addEventListener('pointercancel', release, { signal });
    window.addEventListener('blur', () => {
      held = null;
      el.style.cursor = 'default';
    }, { signal });

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
      cluster.rotation.set(0.35 + Math.sin(t * 0.3) * 0.3, t * SPIN + 0.7, Math.sin(t * 0.2) * 0.15);
      cluster.updateMatrixWorld();
      ray.setFromCamera(mouse, camera);
      const hit = held ?? ray.intersectObject(mesh)[0]?.instanceId;
      el.style.cursor = held !== null ? 'grabbing' : hit !== undefined ? 'grab' : 'default';

      points.forEach((p, i) => {
        hover[i] = THREE.MathUtils.damp(hover[i], i === hit ? 1 : 0, 9, dt);
        dummy.position.copy(p).multiplyScalar(1 + hover[i] * 0.1);
        dummy.scale.setScalar(1 + hover[i] * 0.3);
        dummy.quaternion.copy(home);

        const o = off[i];
        if (i === held) {
          local.copy(cluster.matrixWorld).invert().multiply(holdMatrix);
          local.decompose(o.p, o.q, o.s);
          o.k = 1;
        } else {
          o.k = THREE.MathUtils.damp(o.k, 0, 5, dt); // return speed
        }
        if (o.k > 0.001) {
          dummy.position.lerp(o.p, o.k);
          dummy.quaternion.slerp(o.q, o.k);
          dummy.scale.lerp(o.s, o.k);
        }
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        mesh.setColorAt(i, color.lerpColors(white, glow, hover[i]));
      });
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
      renderer.render(scene, camera);
    });

    return () => {
      events.abort();
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      scene.environment.dispose();
      map.dispose();
      geometry.dispose();
      mesh.material.dispose();
      mesh.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }} />;
}
