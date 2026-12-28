"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buscar } from "@/lib/buscar";
import { indice } from "@/lib/indice";

export default function Busca() {
  const janela = useRef<HTMLDialogElement>(null);
  const [termo, setTermo] = useState("");
  const router = useRouter();
  const achados = buscar(indice, termo);

  const abrir = () => {
    if (janela.current?.open) return;
    setTermo("");
    janela.current?.showModal();
  };
  const fechar = () => janela.current?.close();

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const digitando = (e.target as HTMLElement).closest("input, textarea, [contenteditable]");
      if ((e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !digitando)) {
        e.preventDefault();
        abrir();
      }
    };
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        aria-label="Buscar lições"
        aria-keyshortcuts="Control+K /"
        className="flex h-10 items-center gap-2 rounded-full border bg-card px-3 text-sm text-muted-foreground transition-colors hover:bg-secondary md:w-56 md:px-4"
      >
        <Search aria-hidden="true" size={18} strokeWidth={1.5} />
        <span className="hidden flex-1 text-left md:inline">Buscar lições</span>
        <kbd className="hidden rounded border px-1.5 text-xs md:inline">Ctrl K</kbd>
      </button>

      <dialog
        ref={janela}
        aria-label="Buscar lições"
        onClick={(e) => e.target === e.currentTarget && fechar()}
        className="mx-auto mt-[12vh] w-[min(36rem,92vw)] rounded-3xl border bg-card p-3 text-foreground backdrop:bg-black/50 open:[animation:rise_0.25s_ease_both]"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (achados[0]) {
              fechar();
              router.push(achados[0].href);
            }
          }}
        >
          <label htmlFor="busca" className="sr-only">Buscar lições</label>
          <input
            id="busca"
            type="search"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="Tente “DNS”, “camadas”, “banco”…"
            autoComplete="off"
            className="w-full rounded-2xl border bg-background px-4 py-3"
          />
        </form>
        <p role="status" className="px-2 pt-3 text-sm text-muted-foreground">
          {achados.length ? `${achados.length} ${achados.length === 1 ? "lição" : "lições"}` : "Nenhuma lição encontrada."}
        </p>
        <ul className="mt-2 max-h-[50vh] space-y-1 overflow-y-auto">
          {achados.map((i) => (
            <li key={i.href}>
              <Link href={i.href} onClick={fechar} className="block rounded-2xl px-4 py-3 transition-colors hover:bg-secondary">
                <span className="block font-medium">{i.titulo}</span>
                <span className="block text-sm text-muted-foreground">{i.categoria}</span>
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
