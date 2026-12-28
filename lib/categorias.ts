export type Topico = { titulo: string; href?: string };
export type Categoria = { id: string; nome: string; topicos: Topico[] };

/** Fonte única da barra lateral e da página inicial. Tópico sem href = em breve. */
export const categorias: Categoria[] = [
  {
    id: "fundamentos",
    nome: "Fundamentos",
    topicos: [{ titulo: "Do clique à tela: redes", href: "/licoes/redes" }, { titulo: "Arquitetura em camadas", href: "/licoes/camadas" }, { titulo: "Cliente e servidor", href: "/licoes/cliente-servidor" }, { titulo: "Coesão e acoplamento" }],
  },
  {
    id: "estilos",
    nome: "Estilos e padrões",
    topicos: [{ titulo: "Arquitetura hexagonal" }, { titulo: "Arquitetura limpa" }, { titulo: "MVC" }],
  },
  {
    id: "distribuidos",
    nome: "Sistemas distribuídos",
    topicos: [{ titulo: "Monólito e microsserviços" }, { titulo: "Filas e eventos" }, { titulo: "Cache" }],
  },
  {
    id: "dados",
    nome: "Dados",
    topicos: [{ titulo: "Modelagem" }, { titulo: "Replicação e particionamento" }],
  },
  {
    id: "frontend",
    nome: "Front-end",
    topicos: [{ titulo: "Componentes e estado" }, { titulo: "Renderizar no servidor ou no cliente" }],
  },
  {
    id: "nuvem",
    nome: "Nuvem e DevOps",
    topicos: [{ titulo: "Contêineres" }, { titulo: "Integração e entrega contínuas" }],
  },
  {
    id: "seguranca",
    nome: "Segurança",
    topicos: [{ titulo: "Autenticação e autorização" }],
  },
];
