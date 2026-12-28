"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { semMovimento } from "@/lib/cena";

/** Controles de uma animação em passos. `children` desenha o passo atual. */
export default function Player({
  passos,
  children,
  intervalo = 2600,
}: {
  passos: { titulo: string; texto: string }[];
  /** `irPara` pula para o próximo passo que passa no teste. */
  children: (passo: number, irPara: (testa: (i: number) => boolean) => void) => ReactNode;
  /** ms em cada passo */
  intervalo?: number;
}) {
  const [passo, setPasso] = useState(0);
  // começa sozinho, menos para quem pediu menos movimento
  const parado = useSyncExternalStore(() => () => {}, semMovimento, () => true);
  const [escolha, setTocando] = useState<boolean | null>(null);
  const tocando = escolha ?? !parado;

  useEffect(() => {
    if (!tocando) return;
    const id = setInterval(() => setPasso((p) => (p + 1) % passos.length), intervalo);
    return () => clearInterval(id);
  }, [tocando, passos.length, intervalo]);

  const ir = (d: number) => {
    setTocando(false);
    setPasso((p) => (p + d + passos.length) % passos.length);
  };
  const irPara = (testa: (i: number) => boolean) => {
    const ordem = passos.map((_, i) => (passo + 1 + i) % passos.length);
    const alvo = ordem.find(testa);
    if (alvo === undefined) return;
    setTocando(false);
    setPasso(alvo);
  };
  const botao = "rounded-full border bg-card px-5 py-2 font-medium transition-colors hover:bg-secondary";

  return (
    <div className="rounded-3xl border bg-card p-4 md:p-6">
      {children(passo, irPara)}

      <div className="mt-4 min-h-24 border-t pt-4" aria-live={tocando ? "off" : "polite"}>
        <p className="text-sm tabular-nums text-muted-foreground">
          Passo {passo + 1} de {passos.length}
        </p>
        <p className="mt-1 text-xl font-medium">{passos[passo].titulo}</p>
        <p className="text-muted-foreground">{passos[passo].texto}</p>
      </div>

      <input
        type="range"
        min={0}
        max={passos.length - 1}
        value={passo}
        onChange={(e) => {
          setTocando(false);
          setPasso(Number(e.target.value));
        }}
        aria-label="Arraste para escolher o passo"
        aria-valuetext={passos[passo].titulo}
        className="mt-4 w-full cursor-pointer accent-primary"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={botao} onClick={() => ir(-1)}>Anterior</button>
        <button
          type="button"
          className="rounded-full bg-primary px-5 py-2 font-medium text-primary-foreground hover:bg-primary-hover"
          onClick={() => setTocando(!tocando)}
        >
          {tocando ? "Pausar" : "Animar"}
        </button>
        <button type="button" className={botao} onClick={() => ir(1)}>Próximo</button>
      </div>
    </div>
  );
}
