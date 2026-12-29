"use client";

import { useEffect, useRef } from "react";

const N = 90000;

const VERTEX = `attribute vec2 p;attribute float b;uniform vec2 r;uniform float s;varying float v;
void main(){v=b;gl_Position=vec4(p.x/r.x*2.-1.,1.-p.y/r.y*2.,0,1);gl_PointSize=s;}`;

const FRAGMENT = `precision mediump float;varying float v;
void main(){gl_FragColor=vec4(vec3(.93,.90,.84)*(.12+v),.85);}`;

export default function StoneScatter({ src = "/stone-head.png" }: { src?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false });
    if (!canvas || !gl) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const listeners = new AbortController();
    let raf = 0;
    let cleanupGl = () => {};

    const start = (img: HTMLImageElement) => {
      // Image ke pixels padhkar brightness ke hisaab se particles baantna
      const w = img.width, h = img.height;
      const t = document.createElement("canvas");
      t.width = w;
      t.height = h;
      const x = t.getContext("2d")!;
      x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, w, h).data;

      const cdf = new Float64Array(w * h);
      let sum = 0;
      for (let i = 0; i < w * h; i++) {
        const v = d[i * 4] / 255;
        sum += v > 0 ? 0.04 + Math.pow(v, 1.6) : 0;
        cdf[i] = sum;
      }

      const U = new Float32Array(N * 2), H = new Float32Array(N * 2);
      const P = new Float32Array(N * 2), V = new Float32Array(N * 2);
      const B = new Float32Array(N), R = new Float32Array(N);

      for (let i = 0; i < N; i++) {
        const r = ((i + Math.random()) / N) * sum;
        let a = 0, z = w * h - 1;
        while (a < z) {
          const m = (a + z) >> 1;
          if (cdf[m] < r) a = m + 1;
          else z = m;
        }
        U[i * 2] = ((a % w) + Math.random() - w / 2) / h;
        U[i * 2 + 1] = (((a / w) | 0) + Math.random() - h / 2) / h;
        B[i] = d[a * 4] / 255;
        R[i] = Math.random();
      }

      const shader = (type: number, source: string) => {
        const o = gl.createShader(type)!;
        gl.shaderSource(o, source);
        gl.compileShader(o);
        return o;
      };
      const vs = shader(gl.VERTEX_SHADER, VERTEX);
      const fs = shader(gl.FRAGMENT_SHADER, FRAGMENT);
      const program = gl.createProgram()!;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.useProgram(program);

      const attr = (name: string, data: Float32Array, size: number, usage: number) => {
        const buffer = gl.createBuffer()!;
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, usage);
        const loc = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
        return buffer;
      };
      const bb = attr("b", B, 1, gl.STATIC_DRAW);
      const pb = attr("p", P, 2, gl.DYNAMIC_DRAW);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      let dpr = 1, rad = 0, first = true;
      const resize = () => {
        dpr = Math.min(devicePixelRatio, 2);
        const W = (canvas.width = canvas.clientWidth * dpr);
        const Ht = (canvas.height = canvas.clientHeight * dpr);
        gl.viewport(0, 0, W, Ht);
        const k = Math.min(Ht * 0.88, (W * 0.9 * h) / w);
        rad = k * 0.11;
        for (let i = 0; i < N * 2; i += 2) {
          H[i] = W / 2 + U[i] * k;
          H[i + 1] = Ht / 2 + U[i + 1] * k;
        }
        if (first) {
          P.set(H);
          first = false;
        }
        gl.uniform2f(gl.getUniformLocation(program, "r"), W, Ht);
        gl.uniform1f(gl.getUniformLocation(program, "s"), Math.max(1, k / 620));
      };

      let mx = -1e5, my = -1e5;
      const move = (e: PointerEvent) => {
        const box = canvas.getBoundingClientRect();
        mx = (e.clientX - box.left) * dpr;
        my = (e.clientY - box.top) * dpr;
      };
      const off = () => {
        mx = my = -1e5;
      };
      const { signal } = listeners;
      window.addEventListener("resize", resize, { signal });
      canvas.addEventListener("pointermove", move, { signal });
      canvas.addEventListener("pointerdown", move, { signal });
      canvas.addEventListener("pointerleave", off, { signal });
      canvas.addEventListener("pointercancel", off, { signal });
      canvas.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && off(), { signal });
      resize();

      const frame = () => {
        const r2 = rad * rad, f = still ? 0.4 : 1;
        for (let i = 0, j = 0; i < N; i++, j += 2) {
          const X = P[j], Y = P[j + 1];
          let vx = V[j], vy = V[j + 1];
          const dx = X - mx, dy = Y - my, q = dx * dx + dy * dy;
          if (q < r2) {
            const D = Math.sqrt(q) + 0.01;
            const g = (1 - D / rad) * (2 + R[i] * 6) * dpr * f;
            vx += (dx / D + (R[i] - 0.5) * 1.2) * g;
            vy += (dy / D + (R[(i + 7) % N] - 0.5) * 1.2) * g;
          }
          const k = 0.008 + R[i] * 0.018;
          vx = (vx + (H[j] - X) * k) * 0.87;
          vy = (vy + (H[j + 1] - Y) * k) * 0.87;
          V[j] = vx;
          V[j + 1] = vy;
          P[j] = X + vx;
          P[j + 1] = Y + vy;
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, pb);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, P);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.POINTS, 0, N);
        raf = requestAnimationFrame(frame);
      };
      frame();

      cleanupGl = () => {
        gl.deleteBuffer(bb);
        gl.deleteBuffer(pb);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    };

    const img = new Image();
    img.onload = () => start(img);
    img.src = src;

    return () => {
      img.onload = null;
      cancelAnimationFrame(raf);
      listeners.abort();
      cleanupGl();
    };
  }, [src]);

  return (
    <canvas
      ref={ref}
      aria-label="Sculpted head drawn in particles; move the pointer to scatter them"
      style={{ display: "block", width: "100%", height: "100%", touchAction: "none" }}
    />
  );
}
