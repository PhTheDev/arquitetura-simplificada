import type { Metadata } from "next";
import Aprofundar from "@/components/Aprofundar";
import Historia from "@/components/Historia";
import NavLicoes from "@/components/NavLicoes";
import { numeroDaLicao } from "@/lib/categorias";
import Diagrama from "./Diagrama";
import { camadas } from "./passos";

export const metadata: Metadata = { title: "Arquitetura em camadas • Arquitetura Simplificada" };

export default function Camadas() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-8">
      <p className="text-sm font-medium text-primary">Lição {numeroDaLicao("/licoes/camadas")}</p>
      <h1 className="mt-3 text-4xl md:text-6xl">
        Arquitetura em <span className="font-serif font-normal italic">camadas</span>
      </h1>
      <Historia slug="camadas" />
      <p className="mt-10 max-w-2xl text-lg text-muted-foreground">
        Separar o sistema em andares, cada um com uma responsabilidade. Um pedido desce andar por andar e a resposta sobe pelo mesmo caminho.
      </p>

      <div className="mt-10">
        <Diagrama />
      </div>

      <h2 className="mt-20 text-3xl">O papel de cada camada</h2>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        {camadas.map((c) => (
          <div key={c.nome} className="rounded-3xl border bg-card p-6">
            <dt className="text-lg font-medium">{c.nome}</dt>
            <dd className="mt-2 text-muted-foreground">{c.papel}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-20 text-3xl">Quando usar</h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        É um bom ponto de partida para a maioria das aplicações: fácil de explicar e de testar. O custo aparece quando uma mudança
        pequena obriga a mexer nas quatro camadas, ou quando uma camada só repassa chamadas. Nesse caso, ela não precisa existir.
      </p>
      <Aprofundar slug="camadas" />
      <NavLicoes atual="/licoes/camadas" />
    </main>
  );
}
