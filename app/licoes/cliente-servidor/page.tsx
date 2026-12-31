import type { Metadata } from "next";
import Aprofundar from "@/components/Aprofundar";
import Historia from "@/components/Historia";
import NavLicoes from "@/components/NavLicoes";
import { numeroDaLicao } from "@/lib/categorias";
import Diagrama from "./Diagrama";
import { nos } from "./passos";

export const metadata: Metadata = { title: "Cliente e servidor • Arquitetura Simplificada" };

export default function ClienteServidor() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-8">
      <p className="text-sm font-medium text-primary">Lição {numeroDaLicao("/licoes/cliente-servidor")}</p>
      <h1 className="mt-3 text-4xl md:text-6xl">
        Cliente e <span className="font-serif font-normal italic">servidor</span>
      </h1>
      <Historia slug="cliente-servidor" />
      <p className="mt-10 max-w-2xl text-lg text-muted-foreground">
        Quase tudo na web funciona assim: um lado pede, o outro atende. Acompanhe um pedido de ida e volta.
      </p>

      <div className="mt-10">
        <Diagrama />
      </div>

      <h2 className="mt-20 text-3xl">O papel de cada parte</h2>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {nos.map((n) => (
          <div key={n.nome} className="rounded-3xl border bg-card p-6">
            <dt className="text-lg font-medium">{n.nome}</dt>
            <dd className="mt-2 text-muted-foreground">{n.papel}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-20 text-3xl">O que levar daqui</h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        O cliente está nas mãos de quem usa, então o servidor não pode confiar no que vem de lá: ele confere tudo de novo. Senhas do
        banco e regras importantes ficam do lado do servidor. O custo é depender da rede: se ela falha, o pedido não chega, e a tela
        precisa saber lidar com isso.
      </p>
      <Aprofundar slug="cliente-servidor" />
      <NavLicoes atual="/licoes/cliente-servidor" />
    </main>
  );
}
