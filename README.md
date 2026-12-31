<p align="center">
  <img src="docs/imagens/capa.png" alt="Arquitetura Simplificada: arquitetura de software que dá para ver. Ao lado, um diagrama com navegador, servidor e banco de dados." width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-20232a?logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-0f172a?logo=tailwindcss" alt="Tailwind CSS 4">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-8b6cf5" alt="Licença MIT"></a>
</p>

Site gratuito e de código aberto que ensina arquitetura de software em português, com lições curtas e diagramas animados.
Começa do começo, em como funciona um computador, e vai até a arquitetura limpa. Não precisa saber programar para entrar.

**Nesta página:** [O que tem no site](#o-que-tem-no-site) • [Lições](#lições) • [Rodar](#rodar) • [Como funciona](#como-funciona) • [Criar uma lição](#criar-uma-lição) • [Contribuir](#contribuir)

![Página inicial, com o menu de lições à esquerda e o título “Arquitetura de software que dá para ver”](docs/imagens/inicio.png)

## O que tem no site

### Lições que começam pelo porquê

Cada lição abre com uma história curta que explica por que aquilo importa, antes de qualquer termo técnico.

![Lição “Onde mora um servidor: local, VPS e nuvem”, com o quadro “Por que aprender isso”](docs/imagens/licao.png)

### Diagramas que você controla

Cada diagrama anda passo a passo. Dá para deixar tocando, arrastar até um passo ou clicar em uma parte para ver o papel dela.

![Diagrama da lição de servidores, com as partes servidor local, VPS e nuvem e a explicação do passo](docs/imagens/diagrama.png)

### Busca no texto das lições

<kbd>Ctrl</kbd> + <kbd>K</kbd> ou <kbd>/</kbd> abre a busca. Ela procura também nos passos e no glossário: “firewall” acha a lição certa.

![Busca aberta com a palavra “firewall” digitada](docs/imagens/busca.png)

### Caminho para ir além

No fim de cada lição há vídeos, artigos e livros escolhidos, em português sempre que possível. Os em inglês vêm avisados.

![Seção “Para se aprofundar” da lição de Git](docs/imagens/aprofundar.png)

### Feito para o celular também

<img src="docs/imagens/celular.png" alt="Lição “Arquitetura limpa” na tela de um celular" width="280">

O site tem tema claro e escuro, e respeita quem prefere menos movimento na tela.

## Lições

São 33 lições prontas. A ordem do menu é a ordem de leitura.

| Categoria | Lições |
| --- | --- |
| **Computação** | O computador, o processador, programas na memória, sistema operacional, linguagens de programação, Git |
| **Web** | Cliente e servidor, internet, domínio, DNS e URL, HTTP, servidor web, servidor local, VPS e nuvem, cache, do clique à tela |
| **Segurança** | HTTP e HTTPS, autenticação e autorização, cookie e sessão, CORS, VPN e firewall |
| **APIs** | O que é uma API, JSON, métodos e status, REST, paginação e filtro, versionamento, GraphQL |
| **Arquitetura** | Camadas, MVC, hexagonal, limpa |
| **Dados** | SQL, SQL e NoSQL |
| **Nuvem e DevOps** | Docker |

**Em breve:** coesão e acoplamento, monólito e microsserviços, filas e eventos, modelagem de dados, integração contínua e outras que já aparecem no menu.

## Rodar

Você precisa do [Node.js](https://nodejs.org) 24 ou mais novo e do Git.

```bash
git clone https://github.com/PhTheDev/arquitetura-simplificada.git
cd arquitetura-simplificada
npm install
npm run dev
```

Abra <http://localhost:3000>.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o site no seu computador e atualiza a cada mudança |
| `npm run build` | Gera o site estático em `out/`, pronto para qualquer hospedagem de arquivos |
| `npm run lint` | Confere o estilo do código |
| `node teste-licoes.mjs` | Confere se toda lição está no menu e tem história e materiais |
| `node teste-busca.mjs` | Confere a busca |

## Como funciona

O site é 100% estático: não há back-end nem banco de dados. Uma lição é só conteúdo, e uma única página monta todas elas.

```mermaid
flowchart LR
    A["lib/licoes/<br>conteúdo e passos"] --> P["app/licoes/[slug]<br>monta a página"]
    B["lib/historias.ts<br>por que aprender"] --> P
    C["lib/aprofundar.ts<br>vídeos e artigos"] --> P
    D["lib/categorias.ts<br>menu e ordem"] --> P
    D --> M["Barra lateral, página inicial e busca"]
    A --> M
    P --> O["npm run build<br>arquivos em out/"]
    M --> O
```

```text
app/
  page.tsx              página inicial
  licoes/[slug]/        página que monta as lições de lib/licoes
  licoes/redes/ …       lições com diagrama próprio
components/
  Player.tsx            controles do passo a passo
  Palco.tsx             partes ilustradas do diagrama
  Desenhos.tsx          ilustrações em traço
lib/
  licoes/               conteúdo das lições, por assunto
  historias.ts          por que cada lição existe
  aprofundar.ts         onde continuar estudando
  categorias.ts         menu e ordem de leitura
docs/imagens/           imagens deste README
```

**Tecnologias:** Next.js com exportação estática, React, TypeScript, Tailwind CSS, Framer Motion nas animações e Three.js no fundo da página inicial.

## Criar uma lição

1. **Conteúdo:** acrescente um item em um arquivo de `lib/licoes/`. Os campos estão explicados em [`tipos.ts`](lib/licoes/tipos.ts).
2. **História:** conte em `lib/historias.ts` por que a lição existe.
3. **Materiais:** indique em `lib/aprofundar.ts` onde continuar estudando. Abra cada link antes.
4. **Menu:** ponha o `href` no tópico em `lib/categorias.ts`. A posição define a ordem de leitura.
5. **Confira:** rode `node teste-licoes.mjs`. Ele avisa se faltou algum passo.

O formato de uma lição, resumido:

```ts
{
  slug: "cache",
  titulo: "O que é",
  destaque: "cache",
  intro: "Cache é deixar por perto uma cópia do que você usa muito…",
  partes: [{ nome: "Navegador", exemplo: "Precisa do dado", papel: "Pede a informação.", desenho: "navegador" }],
  passos: [{ parte: 0, titulo: "O primeiro pedido", texto: "…", quadro: ["▸ preciso de logo.png"] }],
  palavras: [{ nome: "TTL", papel: "O prazo de validade da cópia." }],
  levar: "Cache troca novidade por velocidade…",
}
```

`parte` diz qual desenho acende em cada passo, e toda parte precisa de pelo menos um passo. No `quadro`, a linha que começa com `▸ ` fica em destaque.

Se precisar de um diagrama próprio, crie uma pasta em `app/licoes/`, como em `app/licoes/redes/`.

## Contribuir

Achou um erro, um link quebrado ou uma explicação confusa? [Abra uma issue](https://github.com/PhTheDev/arquitetura-simplificada/issues).
Para mudar algo, faça um fork, crie um branch e mande um pull request com `npm run lint`, `npm run build` e os dois testes passando.

Ao escrever, use frases curtas, explique o termo técnico na primeira vez e dê um exemplo do dia a dia antes da definição.

## Licença

[MIT](LICENSE). Pode usar, copiar e adaptar. Os vídeos e artigos indicados pertencem a quem os criou.

## Situação do projeto

🚧 **Projeto em andamento, em fase muito inicial de desenvolvimento.** As lições ainda estão sendo revisadas e podem ter erros, e tanto o conteúdo quanto o código podem mudar bastante.
