"use client";

import Link from "next/link";
import BrandMark from "./BrandMark";
import Busca from "./Busca";

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // armazenamento bloqueado: o tema vale só nesta visita
  }
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border bg-background/80 px-5 py-2.5 backdrop-blur md:px-6">
        <Link href="/">
          <BrandMark />
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-2">
          <Busca />
          <Link href="/#licoes" className="hidden sm:block rounded-full px-4 py-2 text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground">
            Lições
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Alternar tema claro e escuro"
            className="flex h-10 w-10 items-center justify-center rounded-full border bg-card transition-colors hover:bg-secondary"
          >
            <span aria-hidden="true" className="dark:hidden">☀</span>
            <span aria-hidden="true" className="hidden dark:inline">☾</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
