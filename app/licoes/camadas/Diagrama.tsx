"use client";

import { Banco, Engrenagem, Navegador, Regras } from "@/components/Desenhos";
import Palco from "@/components/Palco";
import Player from "@/components/Player";
import { camadas, passos } from "./passos";

// na ordem de `camadas`: apresentação, aplicação, domínio, dados
const desenhos = [Navegador, Engrenagem, Regras, Banco];
const partes = camadas.map((c, i) => ({ nome: c.nome, exemplo: c.exemplo, Desenho: desenhos[i] }));

export default function Diagrama() {
  return (
    <Player passos={passos}>
      {(passo, irPara) => (
        <Palco
          vertical
          rotulo="Camadas, de cima para baixo"
          partes={partes}
          ativa={passos[passo].camada}
          aoEscolher={(i) => irPara((p) => passos[p].camada === i)}
        />
      )}
    </Player>
  );
}
