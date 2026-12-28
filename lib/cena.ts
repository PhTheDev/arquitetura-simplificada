import * as THREE from "three";

export type Cena = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** Chamado a cada frame. dt em segundos. */
  frame: (dt: number) => void;
  /** Recebe as cores do tema atual. */
  theme: (cor: (nome: string) => string) => void;
};

/** Monta renderer, resize, troca de tema e pausa fora da tela. Devolve a limpeza. */
export function montarCena(el: HTMLElement, criar: () => Cena): () => void {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return () => {}; // sem WebGL a página continua legível, só sem a cena
  }
  const { scene, camera, frame, theme } = criar();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  el.appendChild(renderer.domElement);

  const pintar = () => {
    const css = getComputedStyle(document.documentElement);
    theme((nome) => css.getPropertyValue(nome).trim());
  };
  const redimensionar = () => {
    renderer.setSize(el.clientWidth, el.clientHeight);
    camera.aspect = el.clientWidth / el.clientHeight;
    camera.updateProjectionMatrix();
  };
  pintar();
  redimensionar();

  const relogio = new THREE.Timer();
  const desenhar = (t?: number) => {
    relogio.update(t);
    frame(Math.min(relogio.getDelta(), 0.1));
    renderer.render(scene, camera);
  };

  const tamanho = new ResizeObserver(redimensionar);
  tamanho.observe(el);
  const tema = new MutationObserver(pintar);
  tema.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  const visivel = new IntersectionObserver(([e]) =>
    renderer.setAnimationLoop(e.isIntersecting ? desenhar : null),
  );
  visivel.observe(el);

  return () => {
    tamanho.disconnect();
    tema.disconnect();
    visivel.disconnect();
    renderer.setAnimationLoop(null);
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      (m.material as THREE.Material | undefined)?.dispose();
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}

export const semMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
