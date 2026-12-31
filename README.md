# </Arquitetura Simplificada>

Site gratuito e de código aberto que ensina arquitetura de software com diagramas animados.

Next.js (exportação estática), Tailwind CSS, Three.js e Framer Motion. Não há back-end.

## Rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # gera o site estático em out/
```

## Criar uma lição

Uma lição é só conteúdo: acrescente um item em `lib/licoes/`, conte em `lib/historias.ts` por que ela existe, indique em
`lib/aprofundar.ts` onde continuar estudando e ponha o `href` no tópico em
`lib/categorias.ts`. A página é montada por `app/licoes/[slug]`. Confira com `node teste-licoes.mjs`.

Se precisar de um diagrama próprio, crie uma pasta em `app/licoes/`, como em `app/licoes/redes/`.
Os diagramas usam `Player` (passos) e `Palco` (partes ilustradas de `components/Desenhos.tsx`).

## Licença

[MIT](LICENSE)
