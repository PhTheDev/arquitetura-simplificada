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

Cada lição é uma pasta em `app/licoes/`. Use `app/licoes/camadas/` como modelo e
ponha o `href` no tópico em `lib/categorias.ts`. Os diagramas usam `Player` (passos) e `Palco` (partes ilustradas de `components/Desenhos.tsx`).

## Licença

[MIT](LICENSE)
