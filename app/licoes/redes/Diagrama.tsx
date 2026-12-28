"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Dns, Navegador, Servidor } from "@/components/Desenhos";
import Palco from "@/components/Palco";
import Player from "@/components/Player";
import { nos, passos } from "./passos";

// na ordem de `nos`: DNS, navegador, servidor
const desenhos = [Dns, Navegador, Servidor];
const partes = nos.map((nome, i) => ({ nome, Desenho: desenhos[i] }));

function Aparece({ quando, children }: { quando: boolean; children: ReactNode }) {
  const duracao = useReducedMotion() ? 0 : 0.35;
  return (
    <AnimatePresence initial={false}>
      {quando && (
        <motion.div key="item" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: duracao }}>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A janela do navegador enchendo conforme o fluxo avança. */
function Janela({ tela }: { tela: number }) {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-2xl border bg-background">
      <div className="flex flex-wrap items-center gap-2 border-b bg-secondary px-3 py-2 font-mono text-xs md:text-sm">
        <span>{tela >= 3 ? "🔒" : "○"}</span>
        <span>https://exemplo.com/</span>
        {tela >= 1 && <span className="ml-auto text-muted-foreground">203.0.113.10{tela >= 2 && " · conectado"}</span>}
      </div>
      <div className="grid min-h-44 content-start gap-3 p-4">
        <Aparece quando={tela === 4 || tela === 5}>
          <pre className="overflow-x-auto font-mono text-xs text-muted-foreground">{"<html>\n  <body>\n    <h1>Olá</h1>\n    <p>Bem-vindo</p>"}</pre>
        </Aparece>
        <Aparece quando={tela === 5}>
          <pre className="font-mono text-sm text-primary">{"DOM\n└─ html\n   └─ body\n      ├─ h1\n      └─ p"}</pre>
        </Aparece>
        <Aparece quando={tela === 6}>
          <p className="text-3xl font-semibold text-primary">Olá</p>
          <p className="mt-2">Bem-vindo</p>
        </Aparece>
      </div>
    </div>
  );
}

export default function Diagrama() {
  return (
    <Player passos={passos} intervalo={5000}>
      {(passo, irPara) => {
        const { no, tela } = passos[passo];
        return (
          <div className="space-y-3">
            <Palco rotulo="Partes da rede" partes={partes} ativa={no} aoEscolher={(i) => irPara((p) => passos[p].no === i)} />
            <Janela tela={tela} />
          </div>
        );
      }}
    </Player>
  );
}
