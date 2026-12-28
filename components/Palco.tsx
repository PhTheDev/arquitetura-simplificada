"use client";

import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { Mail } from "lucide-react";
import { useRef, type ComponentType } from "react";

export type Parte = { nome: string; exemplo?: string; Desenho: ComponentType };

/** Partes ilustradas e um envelope que anda até a ativa. Dá para clicar ou arrastar. */
export default function Palco({
  partes,
  ativa,
  aoEscolher,
  vertical = false,
  rotulo,
}: {
  partes: Parte[];
  ativa: number;
  aoEscolher: (i: number) => void;
  vertical?: boolean;
  rotulo: string;
}) {
  const trilho = useRef<HTMLDivElement>(null);
  const duracao = useReducedMotion() ? 0 : 0.6;
  const posicao = `${((ativa + 0.5) / partes.length) * 100}%`;

  const soltar = (_: unknown, info: PanInfo) => {
    const r = trilho.current!.getBoundingClientRect();
    const fracao = vertical ? (info.point.y - window.scrollY - r.top) / r.height : (info.point.x - window.scrollX - r.left) / r.width;
    const alvo = Math.min(partes.length - 1, Math.max(0, Math.floor(fracao * partes.length)));
    if (alvo !== ativa) aoEscolher(alvo);
  };

  return (
    <div className={vertical ? "flex gap-3" : "flex flex-col gap-3"}>
      <ol aria-label={rotulo} className={`grid flex-1 gap-2 ${vertical ? "auto-rows-fr" : "grid-cols-3"}`}>
        {partes.map((p, i) => (
          <li key={p.nome} aria-current={i === ativa ? "step" : undefined}>
            <button
              type="button"
              onClick={() => aoEscolher(i)}
              className={`flex h-full w-full items-center gap-3 rounded-2xl border p-3 transition-colors hover:border-primary ${vertical ? "text-left" : "flex-col text-center"} ${i === ativa ? "border-primary bg-primary-soft" : ""}`}
            >
              <span className={`shrink-0 transition-colors ${vertical ? "h-14 w-14" : "h-20 w-20 md:h-28 md:w-28"} ${i === ativa ? "text-primary" : "text-muted-foreground"}`}>
                <p.Desenho />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium md:text-base">{p.nome}</span>
                {p.exemplo && <span className="mt-1 block font-mono text-xs text-muted-foreground md:text-sm">{p.exemplo}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {/* atalho para mouse e toque; pelo teclado, use as partes ou o controle de passos */}
      <div ref={trilho} aria-hidden="true" className={`relative ${vertical ? "-order-1 w-11" : "h-11"}`}>
        <span className={`absolute rounded-full bg-border ${vertical ? "inset-y-6 left-1/2 w-0.5 -translate-x-1/2" : "inset-x-6 top-1/2 h-0.5 -translate-y-1/2"}`} />
        <motion.span
          drag={vertical ? "y" : "x"}
          dragConstraints={trilho}
          dragElastic={0}
          dragMomentum={false}
          // o deslocamento do arraste volta a zero; quem posiciona é left/top
          dragSnapToOrigin
          onDragEnd={soltar}
          initial={false}
          animate={vertical ? { top: posicao } : { left: posicao }}
          transition={{ duration: duracao, ease: [0.16, 1, 0.3, 1] }}
          style={vertical ? { left: 0 } : { top: 0 }}
          className={`absolute flex h-11 w-11 cursor-grab touch-none items-center justify-center rounded-full bg-primary text-primary-foreground active:cursor-grabbing ${vertical ? "-mt-[22px]" : "-ml-[22px]"}`}
        >
          <Mail size={20} />
        </motion.span>
      </div>
    </div>
  );
}
