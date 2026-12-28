"use client";

import { Banco, Navegador, Servidor } from "@/components/Desenhos";
import Palco from "@/components/Palco";
import Player from "@/components/Player";
import { nos, passos } from "./passos";

// na ordem de `nos`: cliente, servidor, banco
const desenhos = [Navegador, Servidor, Banco];
const partes = nos.map((n, i) => ({ nome: n.nome, exemplo: n.exemplo, Desenho: desenhos[i] }));

export default function Diagrama() {
  return (
    <Player passos={passos}>
      {(passo, irPara) => (
        <Palco
          rotulo="Partes, da esquerda para a direita"
          partes={partes}
          ativa={passos[passo].no}
          aoEscolher={(i) => irPara((p) => passos[p].no === i)}
        />
      )}
    </Player>
  );
}
