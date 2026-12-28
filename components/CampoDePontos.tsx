"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { montarCena, semMovimento } from "@/lib/cena";

// Mesmo campo de pontos ondulante do hero do Seleção Simplificada.
const vertexShader = /* glsl */ `
  uniform float uTime;
  varying float vH;
  void main() {
    vec3 p = position;
    float h = sin(p.x * 0.6 + uTime * 0.6) * 0.5 + cos(p.z * 0.5 + uTime * 0.45) * 0.5;
    p.y += h * 0.9;
    vH = h;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = 2.2 * (14.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vH;
  void main() {
    if (length(gl_PointCoord - 0.5) > 0.5) discard;
    gl_FragColor = vec4(uColor, 0.35 + 0.4 * (vH * 0.5 + 0.5));
  }
`;

export default function CampoDePontos() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parado = semMovimento();
    return montarCena(ref.current!, () => {
      const n = 90;
      const pos = new Float32Array(n * n * 3);
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const k = (i * n + j) * 3;
          pos[k] = (i / (n - 1) - 0.5) * 26;
          pos[k + 2] = (j / (n - 1) - 0.5) * 26;
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const uniforms = { uTime: { value: 0 }, uColor: { value: new THREE.Color() } };
      const pontos = new THREE.Points(
        geometry,
        new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false }),
      );
      pontos.rotation.x = 0.35;

      const scene = new THREE.Scene();
      scene.add(pontos);
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.set(0, 4, 11);
      camera.lookAt(0, 0, 0);

      return {
        scene,
        camera,
        frame: (dt) => {
          if (!parado) uniforms.uTime.value += dt;
        },
        theme: (cor) => uniforms.uColor.value.set(cor("--primary")),
      };
    });
  }, []);

  return <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" />;
}
