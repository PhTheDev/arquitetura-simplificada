export type Material = { tipo: "Vídeo" | "Artigo" | "Livro" | "Prática"; titulo: string; autor: string; href: string; ingles?: true };

/** Onde continuar estudando, por lição. Em português sempre que houver um bom material. */
export const aprofundar: Record<string, Material[]> = {
  computador: [
    { tipo: "Vídeo", titulo: "Como funciona um computador (animação)", autor: "Por dentro do computador", href: "https://www.youtube.com/watch?v=RRBO9KYuN28" },
    { tipo: "Artigo", titulo: "Arquitetura de von Neumann", autor: "Wikipédia", href: "https://pt.wikipedia.org/wiki/Arquitetura_de_von_Neumann" },
    { tipo: "Prática", titulo: "Nand to Tetris: construa um computador do zero", autor: "Nand to Tetris", href: "https://www.nand2tetris.org/", ingles: true },
  ],
  processador: [
    { tipo: "Vídeo", titulo: "Como funciona a CPU ou processador do computador?", autor: "Dicionário de Informática", href: "https://www.youtube.com/watch?v=cnnDfE0HboE" },
    { tipo: "Artigo", titulo: "Ciclo de instrução", autor: "Wikipédia", href: "https://pt.wikipedia.org/wiki/Ciclo_de_instru%C3%A7%C3%A3o" },
    { tipo: "Artigo", titulo: "Putting the “You” in CPU", autor: "cpu.land", href: "https://cpu.land/", ingles: true },
  ],
  memoria: [
    { tipo: "Vídeo", titulo: "Memória Stack e Heap, tudo o que você precisa saber", autor: "Pisani da ArcH", href: "https://www.youtube.com/watch?v=Qve5f-PgQ18" },
    { tipo: "Artigo", titulo: "Gerenciamento de memória em JavaScript", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Memory_management" },
  ],
  "sistema-operacional": [
    { tipo: "Vídeo", titulo: "O que é o Kernel???", autor: "TITAN", href: "https://www.youtube.com/watch?v=HX12Jw5lppU" },
    { tipo: "Artigo", titulo: "Sistema operacional", autor: "Wikipédia", href: "https://pt.wikipedia.org/wiki/Sistema_operacional" },
    { tipo: "Livro", titulo: "Operating Systems: Three Easy Pieces (gratuito)", autor: "Remzi e Andrea Arpaci-Dusseau", href: "https://pages.cs.wisc.edu/~remzi/OSTEP/", ingles: true },
  ],
  "linguagem-de-programacao": [
    { tipo: "Vídeo", titulo: "Linguagem compilada vs interpretada: qual é melhor?", autor: "Fabio Akita", href: "https://www.youtube.com/watch?v=SNyh-cubxaU" },
    { tipo: "Artigo", titulo: "Linguagens interpretadas x compiladas: qual é a diferença?", autor: "freeCodeCamp", href: "https://www.freecodecamp.org/portuguese/news/linguagens-de-programacao-interpretadas-x-compiladas-qual-e-a-diferenca/" },
  ],
  git: [
    { tipo: "Vídeo", titulo: "Git e Github: introdução prática para iniciantes", autor: "DevSuperior", href: "https://www.youtube.com/watch?v=_hZf1teRFNg" },
    { tipo: "Prática", titulo: "Learn Git Branching: treine no navegador", autor: "learngitbranching.js.org", href: "https://learngitbranching.js.org/?locale=pt_BR" },
    { tipo: "Livro", titulo: "Pro Git (gratuito)", autor: "git-scm.com", href: "https://git-scm.com/book/pt-br/v2" },
  ],
  "cliente-servidor": [
    { tipo: "Vídeo", titulo: "Cliente Servidor", autor: "Dicionário de Informática", href: "https://www.youtube.com/watch?v=Xmu-EpxcROM" },
    { tipo: "Artigo", titulo: "Visão geral cliente-servidor", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview" },
  ],
  internet: [
    { tipo: "Vídeo", titulo: "A rede global (e invisível) de cabos que mantém a internet funcionando", autor: "BBC News Brasil", href: "https://www.youtube.com/watch?v=DRaTbGYdkvQ" },
    { tipo: "Artigo", titulo: "Como a internet funciona", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work" },
  ],
  "dominio-dns-url": [
    { tipo: "Vídeo", titulo: "Como funciona o DNS", autor: "Simplificando TI", href: "https://www.youtube.com/watch?v=hYmTfiJ0vJc" },
    { tipo: "Artigo", titulo: "O que é um nome de domínio?", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name" },
    { tipo: "Artigo", titulo: "How DNS works, em quadrinhos", autor: "DNSimple", href: "https://dnsimple.com/comics/how-dns-works/", ingles: true },
  ],
  http: [
    { tipo: "Vídeo", titulo: "Conceitos essenciais: o básico de HTTP", autor: "Cod3r Cursos", href: "https://www.youtube.com/watch?v=CXzbUwK6lc8" },
    { tipo: "Artigo", titulo: "Uma visão geral do HTTP", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Overview" },
  ],
  "servidor-web": [
    { tipo: "Vídeo", titulo: "NGINX: o que é e como funciona?", autor: "Locaweb", href: "https://www.youtube.com/watch?v=SdOljdaXV_c" },
    { tipo: "Artigo", titulo: "O que é um servidor web?", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server" },
  ],
  "tipos-de-servidor": [
    { tipo: "Vídeo", titulo: "Entenda o que é nuvem (cloud) em menos de 2 minutos", autor: "DicionarioTec", href: "https://www.youtube.com/watch?v=O8X5aJfi-SM" },
    { tipo: "Vídeo", titulo: "O que é VPS? Como funciona um servidor virtual privado", autor: "Napoleon Host", href: "https://www.youtube.com/watch?v=TvCbQRc7k3s" },
    { tipo: "Artigo", titulo: "O que é a computação em nuvem?", autor: "AWS", href: "https://aws.amazon.com/pt/what-is-cloud-computing/" },
  ],
  cache: [
    { tipo: "Vídeo", titulo: "Como usar cache HTTP: entenda performance na web", autor: "Dias de Dev", href: "https://www.youtube.com/watch?v=IrwIYywpvbM" },
    { tipo: "Artigo", titulo: "Evitar solicitações de rede com o cache HTTP", autor: "web.dev", href: "https://web.dev/articles/http-cache?hl=pt-br" },
  ],
  redes: [
    { tipo: "Vídeo", titulo: "Como browsers funcionam por dentro", autor: "Arthur Takeda", href: "https://www.youtube.com/watch?v=7y4tiOjMUCY" },
    { tipo: "Artigo", titulo: "Como os navegadores funcionam", autor: "web.dev", href: "https://web.dev/articles/howbrowserswork?hl=pt-br" },
    { tipo: "Artigo", titulo: "What happens when…", autor: "Alex Gaynor, no GitHub", href: "https://github.com/alex/what-happens-when", ingles: true },
  ],
  "http-e-https": [
    { tipo: "Vídeo", titulo: "SSL / TLS", autor: "Código Fonte TV", href: "https://www.youtube.com/watch?v=eOsGqXy2vmA" },
    { tipo: "Artigo", titulo: "Como a Let's Encrypt funciona", autor: "Let's Encrypt", href: "https://letsencrypt.org/pt-br/how-it-works/" },
    { tipo: "Artigo", titulo: "How HTTPS works, em quadrinhos", autor: "DNSimple", href: "https://dnsimple.com/comics/how-https-works/", ingles: true },
  ],
  "autenticacao-e-autorizacao": [
    { tipo: "Vídeo", titulo: "Autenticação e autorização explicadas: onde a maioria erra", autor: "Bits Conceituais", href: "https://www.youtube.com/watch?v=X70stGUu-hI" },
    { tipo: "Artigo", titulo: "Autenticação versus autorização", autor: "Microsoft Learn", href: "https://learn.microsoft.com/pt-br/entra/identity-platform/authentication-vs-authorization" },
    { tipo: "Artigo", titulo: "Authentication Cheat Sheet", autor: "OWASP", href: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html", ingles: true },
  ],
  "cookie-e-sessao": [
    { tipo: "Vídeo", titulo: "Como funcionam sessões e cookies no Node.js", autor: "Desvendando o Código", href: "https://www.youtube.com/watch?v=FHgkEnInWh4" },
    { tipo: "Artigo", titulo: "Cookies HTTP", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Cookies" },
  ],
  cors: [
    { tipo: "Vídeo", titulo: "Entenda sobre CORS", autor: "DevPleno", href: "https://www.youtube.com/watch?v=3hzidd-sQfY" },
    { tipo: "Artigo", titulo: "Cross-Origin Resource Sharing (CORS)", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/CORS" },
  ],
  "vpn-e-firewall": [
    { tipo: "Vídeo", titulo: "Entenda o que é uma VPN em 2 minutos", autor: "DicionarioTec", href: "https://www.youtube.com/watch?v=Hk8fVkVMKPY" },
    { tipo: "Vídeo", titulo: "O que é e para que serve um firewall?", autor: "TI Ninja", href: "https://www.youtube.com/watch?v=9bf3rC71OlE" },
    { tipo: "Artigo", titulo: "O que é uma VPN?", autor: "AWS", href: "https://aws.amazon.com/pt/what-is/vpn/" },
  ],
  "o-que-e-api": [
    { tipo: "Vídeo", titulo: "API", autor: "Código Fonte TV", href: "https://www.youtube.com/watch?v=vGuqKIRWosk" },
    { tipo: "Artigo", titulo: "O que é uma API?", autor: "AWS", href: "https://aws.amazon.com/pt/what-is/api/" },
  ],
  json: [
    { tipo: "Vídeo", titulo: "JSON", autor: "Código Fonte TV", href: "https://www.youtube.com/watch?v=P81dE-tkaaA" },
    { tipo: "Artigo", titulo: "Trabalhando com JSON", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Scripting/JSON" },
  ],
  "metodos-e-status": [
    { tipo: "Vídeo", titulo: "RESTful, boas práticas: status codes", autor: "desenvolvedor.io", href: "https://www.youtube.com/watch?v=3AIj-Q3iocQ" },
    { tipo: "Artigo", titulo: "Métodos de requisição HTTP", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Methods" },
    { tipo: "Artigo", titulo: "Códigos de status de respostas HTTP", autor: "MDN", href: "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status" },
  ],
  "api-rest": [
    { tipo: "Vídeo", titulo: "REST", autor: "Código Fonte TV", href: "https://www.youtube.com/watch?v=S7MduKwvVGk" },
    { tipo: "Artigo", titulo: "O que é API REST?", autor: "Red Hat", href: "https://www.redhat.com/pt-br/topics/api/what-is-a-rest-api" },
    { tipo: "Artigo", titulo: "Richardson Maturity Model", autor: "Martin Fowler", href: "https://martinfowler.com/articles/richardsonMaturityModel.html", ingles: true },
  ],
  "paginacao-e-filtro": [
    { tipo: "Artigo", titulo: "Como usar paginação na API REST", autor: "GitHub", href: "https://docs.github.com/pt/rest/using-the-rest-api/using-pagination-in-the-rest-api" },
    { tipo: "Artigo", titulo: "Paginação sem OFFSET", autor: "Use The Index, Luke", href: "https://use-the-index-luke.com/no-offset", ingles: true },
  ],
  "versionamento-de-api": [
    { tipo: "Vídeo", titulo: "Como versionar uma REST API: duas formas de fazer", autor: "AlgaWorks", href: "https://www.youtube.com/watch?v=O-ZCjGCDMxM" },
    { tipo: "Artigo", titulo: "Práticas recomendadas de design de API Web", autor: "Microsoft Learn", href: "https://learn.microsoft.com/pt-br/azure/architecture/best-practices/api-design" },
    { tipo: "Artigo", titulo: "Versionamento semântico", autor: "semver.org", href: "https://semver.org/lang/pt-BR/" },
  ],
  graphql: [
    { tipo: "Vídeo", titulo: "GraphQL", autor: "Código Fonte TV", href: "https://www.youtube.com/watch?v=xbLpIhCsIdg" },
    { tipo: "Artigo", titulo: "Learn GraphQL", autor: "Documentação oficial", href: "https://graphql.org/learn/", ingles: true },
  ],
  camadas: [
    { tipo: "Vídeo", titulo: "Tudo sobre a arquitetura em camadas", autor: "Fulltureschool", href: "https://www.youtube.com/watch?v=doAQjr0mwdg" },
    { tipo: "Livro", titulo: "Capítulo 7: Arquitetura (gratuito)", autor: "Engenharia de Software Moderna", href: "https://engsoftmoderna.info/cap7.html" },
  ],
  mvc: [
    { tipo: "Vídeo", titulo: "Curso de MVC: o que é MVC?", autor: "DevMedia", href: "https://www.youtube.com/watch?v=fI_w0XBo4ZM" },
    { tipo: "Artigo", titulo: "MVC", autor: "Wikipédia", href: "https://pt.wikipedia.org/wiki/MVC" },
    { tipo: "Artigo", titulo: "GUI Architectures", autor: "Martin Fowler", href: "https://martinfowler.com/eaaDev/uiArchs.html", ingles: true },
  ],
  "arquitetura-hexagonal": [
    { tipo: "Vídeo", titulo: "Aprendendo sobre a arquitetura hexagonal", autor: "Danilo Caneschi", href: "https://www.youtube.com/watch?v=QqmkumHHNgY" },
    { tipo: "Artigo", titulo: "O que é uma arquitetura hexagonal?", autor: "Engenharia de Software Moderna", href: "https://engsoftmoderna.info/artigos/arquitetura-hexagonal.html" },
    { tipo: "Artigo", titulo: "Hexagonal architecture, por quem criou a ideia", autor: "Alistair Cockburn", href: "https://alistair.cockburn.us/hexagonal-architecture", ingles: true },
  ],
  "arquitetura-limpa": [
    { tipo: "Vídeo", titulo: "Clean Architecture (Arquitetura Limpa)", autor: "Código Fonte TV", href: "https://www.youtube.com/watch?v=ow8UUjS5vzU" },
    { tipo: "Vídeo", titulo: "Clean Architecture e Hexagonal: o propósito e as semelhanças", autor: "Dev Eficiente", href: "https://www.youtube.com/watch?v=_OIoAYFmbx8" },
    { tipo: "Artigo", titulo: "Construindo sistemas com uma arquitetura limpa", autor: "Engenharia de Software Moderna", href: "https://engsoftmoderna.info/artigos/arquitetura-limpa.html" },
  ],
  sql: [
    { tipo: "Vídeo", titulo: "Curso SQL para iniciantes", autor: "Hashtag Programação", href: "https://www.youtube.com/watch?v=6M-jFECiHog" },
    { tipo: "Prática", titulo: "SQLBolt: exercícios no navegador", autor: "SQLBolt", href: "https://sqlbolt.com/", ingles: true },
  ],
  "sql-e-nosql": [
    { tipo: "Vídeo", titulo: "NoSQL", autor: "Código Fonte TV", href: "https://www.youtube.com/watch?v=1B64oqE8PLs" },
    { tipo: "Artigo", titulo: "O que é NoSQL?", autor: "AWS", href: "https://aws.amazon.com/pt/nosql/" },
  ],
  docker: [
    { tipo: "Vídeo", titulo: "Docker em 22 minutos: teoria e prática", autor: "Ayrton Teshima", href: "https://www.youtube.com/watch?v=Kzcz-EVKBEQ" },
    { tipo: "Artigo", titulo: "O que é Docker?", autor: "Red Hat", href: "https://www.redhat.com/pt-br/topics/containers/what-is-docker" },
  ],
};
