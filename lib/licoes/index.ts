import { api } from "./api";
import { hexagonal, limpa, mvc, nosql, sql } from "./arquitetura";
import { computacao } from "./computacao";
import { docker, git } from "./ferramentas";
import { seguranca } from "./seguranca";
import type { Licao } from "./tipos";
import { web } from "./web";

/** Lições montadas por app/licoes/[slug]. A ordem de leitura fica em lib/categorias.ts. */
export const licoes: Licao[] = [...computacao, git, ...web, ...seguranca, ...api, mvc, hexagonal, limpa, sql, nosql, docker];
