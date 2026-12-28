import { passos as camadas } from "@/app/licoes/camadas/passos";
import { passos as clienteServidor } from "@/app/licoes/cliente-servidor/passos";
import { passos as redes } from "@/app/licoes/redes/passos";
import type { Item } from "./buscar";
import { categorias } from "./categorias";

// o texto dos passos também é pesquisável: "DNS" acha a lição de redes
const passosDe: Record<string, { titulo: string; texto: string }[]> = {
  "/licoes/redes": redes,
  "/licoes/camadas": camadas,
  "/licoes/cliente-servidor": clienteServidor,
};

export const indice: Item[] = categorias.flatMap((c) =>
  c.topicos.flatMap((t) =>
    t.href
      ? [{ titulo: t.titulo, categoria: c.nome, href: t.href, texto: (passosDe[t.href] ?? []).map((p) => `${p.titulo} ${p.texto}`).join(" ") }]
      : [],
  ),
);
