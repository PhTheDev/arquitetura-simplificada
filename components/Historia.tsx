import { historias } from "@/lib/historias";

/** Abre a lição contando por que ela existe. */
export default function Historia({ slug }: { slug: string }) {
  return (
    <section className="mt-8 max-w-2xl border-l-2 border-primary pl-5">
      <h2 className="text-sm font-medium tracking-normal text-primary">Por que aprender isso</h2>
      {historias[slug].map((p) => (
        <p key={p} className="mt-3 text-lg leading-relaxed">{p}</p>
      ))}
    </section>
  );
}
