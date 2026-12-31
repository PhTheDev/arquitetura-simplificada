export type Topico = { titulo: string; href?: string; /** Subtítulo que reúne tópicos vizinhos. */ grupo?: string };
export type Categoria = { id: string; nome: string; topicos: Topico[] };

/** Fonte única da barra lateral, da página inicial e da ordem de leitura. Tópico sem href = em breve. */
export const categorias: Categoria[] = [
  {
    id: "fundamentos",
    nome: "Fundamentos",
    topicos: [
      { grupo: "Computação", titulo: "O computador", href: "/licoes/computador" },
      { grupo: "Computação", titulo: "O processador", href: "/licoes/processador" },
      { grupo: "Computação", titulo: "Programas na memória", href: "/licoes/memoria" },
      { grupo: "Computação", titulo: "O sistema operacional", href: "/licoes/sistema-operacional" },
      { grupo: "Computação", titulo: "Linguagens de programação", href: "/licoes/linguagem-de-programacao" },
      { grupo: "Computação", titulo: "Git", href: "/licoes/git" },
      { grupo: "Web", titulo: "Cliente e servidor", href: "/licoes/cliente-servidor" },
      { grupo: "Web", titulo: "A internet", href: "/licoes/internet" },
      { grupo: "Web", titulo: "Domínio, DNS e URL", href: "/licoes/dominio-dns-url" },
      { grupo: "Web", titulo: "O protocolo HTTP", href: "/licoes/http" },
      { grupo: "Web", titulo: "Servidor web", href: "/licoes/servidor-web" },
      { grupo: "Web", titulo: "Local, VPS e nuvem", href: "/licoes/tipos-de-servidor" },
      { grupo: "Web", titulo: "Cache", href: "/licoes/cache" },
      { grupo: "Web", titulo: "Do clique à tela: redes", href: "/licoes/redes" },
      { grupo: "Segurança", titulo: "HTTP e HTTPS", href: "/licoes/http-e-https" },
      { grupo: "Segurança", titulo: "Autenticação e autorização", href: "/licoes/autenticacao-e-autorizacao" },
      { grupo: "Segurança", titulo: "Cookie e sessão", href: "/licoes/cookie-e-sessao" },
      { grupo: "Segurança", titulo: "CORS", href: "/licoes/cors" },
      { grupo: "Segurança", titulo: "VPN e firewall", href: "/licoes/vpn-e-firewall" },
      { grupo: "APIs", titulo: "O que é uma API", href: "/licoes/o-que-e-api" },
      { grupo: "APIs", titulo: "JSON", href: "/licoes/json" },
      { grupo: "APIs", titulo: "Métodos e códigos de status", href: "/licoes/metodos-e-status" },
      { grupo: "APIs", titulo: "API REST e RESTful", href: "/licoes/api-rest" },
      { grupo: "APIs", titulo: "Paginação e filtro", href: "/licoes/paginacao-e-filtro" },
      { grupo: "APIs", titulo: "Versionamento de API", href: "/licoes/versionamento-de-api" },
      { grupo: "APIs", titulo: "GraphQL", href: "/licoes/graphql" },
      { grupo: "Arquitetura", titulo: "Arquitetura em camadas", href: "/licoes/camadas" },
      { grupo: "Arquitetura", titulo: "Coesão e acoplamento" },
    ],
  },
  {
    id: "estilos",
    nome: "Estilos e padrões",
    topicos: [{ titulo: "MVC", href: "/licoes/mvc" }, { titulo: "Arquitetura hexagonal", href: "/licoes/arquitetura-hexagonal" }, { titulo: "Arquitetura limpa", href: "/licoes/arquitetura-limpa" }],
  },
  {
    id: "distribuidos",
    nome: "Sistemas distribuídos",
    topicos: [{ titulo: "Monólito e microsserviços" }, { titulo: "Filas e eventos" }, { titulo: "Cache distribuído" }],
  },
  {
    id: "dados",
    nome: "Dados",
    topicos: [{ titulo: "SQL", href: "/licoes/sql" }, { titulo: "SQL e NoSQL", href: "/licoes/sql-e-nosql" }, { titulo: "Modelagem" }, { titulo: "Replicação e particionamento" }],
  },
  {
    id: "frontend",
    nome: "Front-end",
    topicos: [{ titulo: "Componentes e estado" }, { titulo: "Renderizar no servidor ou no cliente" }],
  },
  {
    id: "nuvem",
    nome: "Nuvem e DevOps",
    topicos: [{ titulo: "Docker", href: "/licoes/docker" }, { titulo: "Integração e entrega contínuas" }],
  },
  {
    id: "seguranca",
    nome: "Segurança",
    topicos: [{ titulo: "Autenticação e autorização na prática" }],
  },
];

const ordem = categorias.flatMap((c) => c.topicos).filter((t) => t.href);

export function numeroDaLicao(href: string): number {
  return ordem.findIndex((t) => t.href === href) + 1;
}
