export type Item = { titulo: string; categoria: string; href: string; texto: string };

const normalizar = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Todas as palavras precisam aparecer; quem casa no título vem primeiro. */
export function buscar(itens: Item[], termo: string): Item[] {
  const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
  if (!palavras.length) return itens;
  const casa = (s: string) => palavras.every((p) => normalizar(s).includes(p));
  return itens
    .filter((i) => casa(`${i.titulo} ${i.categoria} ${i.texto}`))
    .sort((a, b) => Number(casa(b.titulo)) - Number(casa(a.titulo)));
}
