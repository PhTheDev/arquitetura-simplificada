import Link from "next/link";
import CampoDePontos from "@/components/CampoDePontos";
import { categorias } from "@/lib/categorias";

export default function Home() {
  return (
    <main>
      <section className="relative isolate overflow-hidden px-5 pb-28 pt-24 text-center md:pb-40 md:pt-32">
        <CampoDePontos />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
        <div className="relative mx-auto max-w-4xl">
          <p className="rise mx-auto inline-flex items-center gap-2 rounded-full border bg-card/80 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-highlight ring-2 ring-primary/30" />
            Gratuito e de código aberto
          </p>
          <h1 className="rise mt-8 text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[0.98]" style={{ ["--i" as string]: 1 }}>
            Arquitetura de software <span className="font-serif font-normal italic">que dá para ver.</span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-xl text-lg text-muted-foreground md:text-xl" style={{ ["--i" as string]: 2 }}>
            Lições curtas, com diagramas animados que mostram o que acontece dentro de um sistema.
          </p>
          <div className="rise mt-10" style={{ ["--i" as string]: 3 }}>
            <Link href="/licoes/computador" className="inline-flex rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary-hover">
              Começar pela primeira lição →
            </Link>
          </div>
        </div>
      </section>

      <section id="licoes" className="scroll-mt-24 px-5 pb-16 md:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-medium md:text-5xl">Lições</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {categorias.map((c) => {
              const grupos = [...new Set(c.topicos.map((t) => t.grupo))];
              const dividida = grupos.length > 1;
              return (
                <li key={c.id} className={`lift rounded-3xl border bg-card p-7 hover:border-primary/40 ${dividida ? "col-span-full" : ""}`}>
                  <h3 className="text-xl font-medium">{c.nome}</h3>
                  <div className={dividida ? "mt-4 grid gap-8 sm:grid-cols-2 xl:grid-cols-3" : "mt-4"}>
                    {grupos.map((g) => (
                      <div key={g ?? c.id}>
                        {g && <h4 className="mb-3 text-sm font-medium text-muted-foreground">{g}</h4>}
                        <ul className="space-y-2">
                          {c.topicos.filter((t) => t.grupo === g).map((t) => (
                            <li key={t.titulo}>
                              {t.href ? (
                                <Link href={t.href} className="font-medium text-primary underline-offset-4 hover:underline">
                                  {t.titulo} →
                                </Link>
                              ) : (
                                <span className="text-muted-foreground">{t.titulo} · em breve</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
