import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Aprofundar from "@/components/Aprofundar";
import Historia from "@/components/Historia";
import NavLicoes from "@/components/NavLicoes";
import { numeroDaLicao } from "@/lib/categorias";
import { licoes } from "@/lib/licoes";
import type { Licao } from "@/lib/licoes/tipos";
import Diagrama from "./Diagrama";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return licoes.map(({ slug }) => ({ slug }));
}

async function acharLicao({ params }: Props): Promise<Licao> {
  const { slug } = await params;
  return licoes.find((l) => l.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { titulo, destaque, intro } = await acharLicao(props);
  return { title: `${titulo} ${destaque} • Arquitetura Simplificada`, description: intro };
}

function Fichas({ titulo, itens }: { titulo: string; itens: { nome: string; papel: string }[] }) {
  return (
    <>
      <h2 className="mt-20 text-3xl">{titulo}</h2>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {itens.map((i) => (
          <div key={i.nome} className="rounded-3xl border bg-card p-6">
            <dt className="text-lg font-medium">{i.nome}</dt>
            <dd className="mt-2 text-muted-foreground">{i.papel}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default async function PaginaDaLicao(props: Props) {
  const { slug, titulo, destaque, intro, partes, passos, palavras, levar } = await acharLicao(props);
  const href = `/licoes/${slug}`;

  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-8">
      <p className="text-sm font-medium text-primary">Lição {numeroDaLicao(href)}</p>
      <h1 className="mt-3 text-4xl md:text-6xl">
        {titulo} <span className="font-serif font-normal italic">{destaque}</span>
      </h1>
      <Historia slug={slug} />
      <p className="mt-10 max-w-2xl text-lg text-muted-foreground">{intro}</p>

      <div className="mt-10">
        {/* key: ao trocar de lição, a animação recomeça do passo 1 */}
        <Diagrama key={slug} partes={partes} passos={passos} />
      </div>

      <Fichas titulo="O papel de cada parte" itens={partes} />
      <Fichas titulo="Palavras que você vai ouvir" itens={palavras} />

      <h2 className="mt-20 text-3xl">O que levar daqui</h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">{levar}</p>
      <Aprofundar slug={slug} />
      <NavLicoes atual={href} />
    </main>
  );
}
