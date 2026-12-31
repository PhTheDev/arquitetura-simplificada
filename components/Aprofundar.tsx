import { aprofundar } from "@/lib/aprofundar";

/** Fecha a lição com vídeos e textos de fora, para quem quer ir além. */
export default function Aprofundar({ slug }: { slug: string }) {
  return (
    <section>
      <h2 className="mt-20 text-3xl">Para se aprofundar</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {aprofundar[slug].map((m) => (
          <li key={m.href}>
            <a href={m.href} target="_blank" rel="noopener noreferrer" className="lift block h-full rounded-3xl border bg-card p-6 hover:border-primary/40">
              <span className="block text-sm text-primary">{m.tipo}{m.ingles && " • em inglês"}</span>
              <span className="mt-2 block text-lg font-medium">{m.titulo}</span>
              <span className="mt-1 block text-muted-foreground">{m.autor}</span>
              <span className="sr-only"> (abre em outra aba)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
