export type NomeDesenho =
  | "navegador" | "servidor" | "dns" | "banco" | "engrenagem" | "regras" | "teclado" | "chip" | "memoria"
  | "codigo" | "calculadora" | "janelas" | "roteador" | "pessoa" | "cadeado" | "muro" | "documento" | "caixa" | "nuvem";

/** Conteúdo de uma lição. A página é montada por app/licoes/[slug]. */
export type Licao = {
  slug: string;
  titulo: string;
  /** Fim do título, em itálico. */
  destaque: string;
  intro: string;
  /** Três partes ficam lado a lado; outra quantidade fica empilhada. */
  partes: { nome: string; exemplo: string; papel: string; desenho: NomeDesenho }[];
  /** `parte` é onde a mensagem está. Linha do `quadro` que começa com "▸ " fica em destaque; a marca não conta no alinhamento. */
  passos: { parte: number; titulo: string; texto: string; quadro: string[] }[];
  /** Palavras novas que valem uma explicação curta. */
  palavras: { nome: string; papel: string }[];
  levar: string;
};
