// Mesma marca do Seleção Simplificada: o nome vira uma tag de código.
export default function BrandMark() {
  return (
    <span className="group inline-flex select-none items-baseline gap-1 whitespace-nowrap font-mono text-lg tracking-tight">
      <span aria-hidden="true" className="font-bold text-primary transition-transform duration-300 group-hover:-translate-x-0.5">&lt;/</span>
      <span className="font-extrabold">Arquitetura</span>
      <span className="hidden font-normal text-muted-foreground sm:inline">Simplificada</span>
      <span aria-hidden="true" className="font-bold text-primary transition-transform duration-300 group-hover:translate-x-0.5">&gt;</span>
    </span>
  );
}
