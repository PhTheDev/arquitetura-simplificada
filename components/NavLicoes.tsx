import Link from "next/link";
import { categorias } from "@/lib/categorias";

// a ordem da barra lateral é a ordem de leitura
const licoes = categorias.flatMap((c) => c.topicos).filter((t) => t.href);

export default function NavLicoes({ atual }: { atual: string }) {
  const i = licoes.findIndex((l) => l.href === atual);
  const classe = "lift block flex-1 rounded-3xl border bg-card p-5 hover:border-primary/40";
  const anterior = licoes[i - 1];
  const proxima = licoes[i + 1];

  return (
    <nav aria-label="Entre lições" className="mt-16 flex flex-col gap-4 sm:flex-row">
      {anterior && (
        <Link href={anterior.href!} className={classe}>
          <span className="block text-sm text-muted-foreground">← Anterior</span>
          <span className="mt-1 block font-medium">{anterior.titulo}</span>
        </Link>
      )}
      {proxima && (
        <Link href={proxima.href!} className={`${classe} sm:text-right`}>
          <span className="block text-sm text-muted-foreground">Próxima →</span>
          <span className="mt-1 block font-medium">{proxima.titulo}</span>
        </Link>
      )}
    </nav>
  );
}
