"use client";

import type { ComponentType } from "react";
import * as D from "@/components/Desenhos";
import Palco from "@/components/Palco";
import Player from "@/components/Player";
import type { Licao, NomeDesenho } from "@/lib/licoes/tipos";

const desenhos: Record<NomeDesenho, ComponentType> = {
  navegador: D.Navegador,
  servidor: D.Servidor,
  dns: D.Dns,
  banco: D.Banco,
  engrenagem: D.Engrenagem,
  regras: D.Regras,
  teclado: D.Teclado,
  chip: D.Chip,
  memoria: D.Memoria,
  codigo: D.Codigo,
  calculadora: D.Calculadora,
  janelas: D.Janelas,
  roteador: D.Roteador,
  pessoa: D.Pessoa,
  cadeado: D.Cadeado,
  muro: D.Muro,
  documento: D.Documento,
  caixa: D.Caixa,
  nuvem: D.Nuvem,
};

export default function Diagrama({ partes, passos }: Pick<Licao, "partes" | "passos">) {
  const ilustradas = partes.map((p) => ({ nome: p.nome, exemplo: p.exemplo, Desenho: desenhos[p.desenho] }));
  // altura do maior quadro, para a página não pular entre os passos
  const linhas = Math.max(...passos.map((p) => p.quadro.length));

  return (
    <Player passos={passos} intervalo={5000}>
      {(passo, irPara) => (
        <div className="space-y-3">
          <Palco
            vertical={partes.length !== 3}
            rotulo="Partes do diagrama"
            partes={ilustradas}
            ativa={passos[passo].parte}
            aoEscolher={(i) => irPara((p) => passos[p].parte === i)}
          />
          <pre
            aria-hidden="true"
            style={{ minHeight: `calc(${linhas} * 1.75em + 2rem)` }}
            className="overflow-x-auto rounded-2xl border bg-background p-4 font-mono text-xs leading-[1.75] md:text-sm"
          >
            {passos[passo].quadro.map((linha, i) => (
              <span key={i} className={`block min-h-[1.75em] ${linha.startsWith("▸") ? "text-primary" : "text-muted-foreground"}`}>
                {/* a marca ocupa uma coluna fixa, para as linhas ficarem alinhadas */}
                <span className="inline-block w-[2ch]">{linha.startsWith("▸") && "▸"}</span>
                {linha.replace(/^▸ ?/, "")}
              </span>
            ))}
          </pre>
        </div>
      )}
    </Player>
  );
}
