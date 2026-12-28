import BrandMark from "./BrandMark";

export default function Footer() {
  return (
    <footer className="px-3 pb-6 pt-12 md:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border bg-card px-6 py-10 md:px-14">
        <BrandMark />
        <p className="mt-6 max-w-md font-serif text-3xl leading-tight">Entender antes de decorar.</p>
        <p className="mt-4 max-w-md text-muted-foreground">
          Projeto gratuito e de código aberto, sob licença MIT.
        </p>
      </div>
    </footer>
  );
}
