import type { Metadata } from "next";
import Aprofundar from "@/components/Aprofundar";
import Historia from "@/components/Historia";
import NavLicoes from "@/components/NavLicoes";
import { numeroDaLicao } from "@/lib/categorias";
import Diagrama from "./Diagrama";

export const metadata: Metadata = { title: "Do clique à tela • Arquitetura Simplificada" };

const pecas = [
  { nome: "IP", papel: "O endereço numérico de um computador na rede." },
  { nome: "DNS", papel: "A agenda que troca nomes, como exemplo.com, por endereços IP." },
  { nome: "TCP e TLS", papel: "Um entrega os dados completos e em ordem. O outro protege o que vai dentro." },
  { nome: "HTTP", papel: "A linguagem dos pedidos e respostas entre navegador e servidor." },
  { nome: "DOM", papel: "A árvore que o navegador monta a partir do HTML." },
  { nome: "Cache", papel: "Cópias guardadas para não buscar de novo o que não mudou." },
];

export default function Redes() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-8">
      <p className="text-sm font-medium text-primary">Lição {numeroDaLicao("/licoes/redes")}</p>
      <h1 className="mt-3 text-4xl md:text-6xl">
        Do clique à <span className="font-serif font-normal italic">tela</span>
      </h1>
      <Historia slug="redes" />
      <p className="mt-10 max-w-2xl text-lg text-muted-foreground">
        Antes de falar de arquitetura, vale saber o que acontece entre clicar em um link e ver a página. Acompanhe o caminho inteiro.
      </p>

      <div className="mt-10">
        <Diagrama />
      </div>

      <h2 className="mt-20 text-3xl">As peças do caminho</h2>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        {pecas.map((p) => (
          <div key={p.nome} className="rounded-3xl border bg-card p-6">
            <dt className="text-lg font-medium">{p.nome}</dt>
            <dd className="mt-2 text-muted-foreground">{p.papel}</dd>
          </div>
        ))}
      </dl>

      <Aprofundar slug="redes" />
      <NavLicoes atual="/licoes/redes" />
    </main>
  );
}
