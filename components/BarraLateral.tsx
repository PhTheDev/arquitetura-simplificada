"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Cloud, Database, Monitor, Network, Shapes, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { categorias } from "@/lib/categorias";

const ease = [0.16, 1, 0.3, 1] as const;

const icones: Record<string, typeof BookOpen> = {
  fundamentos: BookOpen,
  estilos: Shapes,
  distribuidos: Network,
  dados: Database,
  frontend: Monitor,
  nuvem: Cloud,
  seguranca: ShieldCheck,
};

function Abas({
  recolhida,
  expandir,
  aoNavegar,
}: {
  recolhida: boolean;
  expandir?: () => void;
  aoNavegar?: () => void;
}) {
  const caminho = usePathname().replace(/\/$/, "");
  const [aberta, setAberta] = useState<string | null>(
    () => (categorias.find((c) => c.topicos.some((t) => t.href === caminho)) ?? categorias[0]).id,
  );
  const duracao = useReducedMotion() ? 0 : 0.35;
  const id = useId();

  return (
    <ul className="space-y-1">
      {categorias.map((c) => {
        const expandida = !recolhida && aberta === c.id;
        const Icone = icones[c.id];
        return (
          <li key={c.id}>
            <button
              type="button"
              aria-expanded={expandida}
              aria-controls={`${id}-${c.id}`}
              aria-label={c.nome}
              title={recolhida ? c.nome : undefined}
              onClick={() => {
                if (recolhida) {
                  expandir?.();
                  setAberta(c.id);
                } else setAberta(expandida ? null : c.id);
              }}
              className="flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-secondary"
            >
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${aberta === c.id ? "bg-primary text-primary-foreground" : "bg-primary-soft text-accent-foreground"}`}
              >
                <Icone size={18} strokeWidth={1.75} />
              </span>
              {!recolhida && (
                <>
                  <span className="flex-1 whitespace-nowrap font-medium">{c.nome}</span>
                  <motion.span aria-hidden="true" initial={false} animate={{ rotate: expandida ? 90 : 0 }} transition={{ duration: duracao, ease }} className="text-muted-foreground">
                    ›
                  </motion.span>
                </>
              )}
            </button>
            <div id={`${id}-${c.id}`}>
              <AnimatePresence initial={false}>
                {expandida && (
                  <motion.ul
                    key="topicos"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: duracao, ease }}
                    className="ml-6 overflow-hidden border-l pl-3"
                  >
                    {c.topicos.map((t, i) => (
                      <li key={t.titulo} className="py-0.5 text-sm">
                        {t.grupo && t.grupo !== c.topicos[i - 1]?.grupo && (
                          <p className="px-3 pb-1 pt-3 text-xs font-medium text-primary">{t.grupo}</p>
                        )}
                        {t.href ? (
                          <Link
                            href={t.href}
                            onClick={aoNavegar}
                            aria-current={caminho === t.href ? "page" : undefined}
                            className={`block rounded-xl px-3 py-2 transition-colors hover:bg-secondary ${caminho === t.href ? "bg-primary-soft font-medium text-accent-foreground" : ""}`}
                          >
                            {t.titulo}
                          </Link>
                        ) : (
                          <span className="block px-3 py-2 text-muted-foreground">
                            {t.titulo} <span className="text-xs">· em breve</span>
                          </span>
                        )}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function BarraLateral() {
  const [recolhida, setRecolhida] = useState(false);
  const gaveta = useRef<HTMLDialogElement>(null);
  const duracao = useReducedMotion() ? 0 : 0.45;
  const fechar = () => gaveta.current?.close();

  return (
    <>
      {/* telas largas: coluna que retrai e expande */}
      <motion.aside
        initial={false}
        animate={{ width: recolhida ? 76 : 288 }}
        transition={{ duration: duracao, ease }}
        className="sticky top-20 hidden h-[calc(100dvh-5.5rem)] shrink-0 self-start overflow-y-auto overflow-x-hidden rounded-3xl border bg-card p-3 md:ml-3 md:mt-3 md:block"
      >
        <button
          type="button"
          onClick={() => setRecolhida((v) => !v)}
          aria-expanded={!recolhida}
          aria-label={recolhida ? "Expandir barra lateral" : "Retrair barra lateral"}
          className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:bg-secondary"
        >
          <motion.span aria-hidden="true" initial={false} animate={{ rotate: recolhida ? 180 : 0 }} transition={{ duration: duracao, ease }}>
            «
          </motion.span>
        </button>
        <nav aria-label="Categorias">
          <Abas recolhida={recolhida} expandir={() => setRecolhida(false)} />
        </nav>
      </motion.aside>

      {/* telefone: gaveta. <dialog> já cuida de foco e Esc */}
      <button
        type="button"
        onClick={() => gaveta.current?.showModal()}
        className="fixed bottom-4 left-4 z-40 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground md:hidden"
      >
        Categorias
      </button>
      <dialog
        ref={gaveta}
        aria-label="Categorias"
        onClick={(e) => e.target === e.currentTarget && fechar()}
        className="m-0 h-dvh max-h-none w-[min(20rem,85vw)] rounded-r-3xl border-r bg-card p-3 text-foreground backdrop:bg-black/50 open:[animation:rise_0.3s_ease_both]"
      >
        <button type="button" onClick={fechar} className="mb-3 rounded-full border px-4 py-2 text-sm">
          Fechar
        </button>
        <nav aria-label="Categorias">
          <Abas recolhida={false} aoNavegar={fechar} />
        </nav>
      </dialog>
    </>
  );
}
