import { api } from "./api";
import { computacao } from "./computacao";
import { git } from "./ferramentas";
import { seguranca } from "./seguranca";
import type { Licao } from "./tipos";
import { web } from "./web";

/** Lições montadas por app/licoes/[slug]. A ordem de leitura fica em lib/categorias.ts. */
export const licoes: Licao[] = [...computacao, git, ...web, ...seguranca, ...api];
