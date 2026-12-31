import type { Licao } from "./tipos";

export const mvc: Licao = {
  slug: "mvc",
  titulo: "Arquitetura",
  destaque: "MVC",
  intro: "MVC separa o código em três papéis: Model, View e Controller. Em um restaurante: o garçom anota, a cozinha prepara e o prato chega bonito à mesa. Ninguém faz o trabalho do outro.",
  partes: [
    { nome: "Controller", exemplo: "O garçom", papel: "Recebe o pedido, chama o Model e escolhe qual View mostrar.", desenho: "engrenagem" },
    { nome: "Model", exemplo: "A cozinha", papel: "Cuida dos dados e das regras do negócio. Não sabe nada sobre telas.", desenho: "banco" },
    { nome: "View", exemplo: "O prato montado", papel: "Mostra os dados para a pessoa. Não decide regras.", desenho: "navegador" },
  ],
  passos: [
    { parte: 0, titulo: "O pedido chega ao Controller", texto: "Ana abre a página do produto 7. O sistema vê o endereço e chama o Controller certo.", quadro: ["GET /produtos/7", "▸ ProdutoController.mostrar(7)"] },
    { parte: 1, titulo: "O Controller pergunta ao Model", texto: "Ele não vai ao banco sozinho. Pede o produto a quem entende de produtos.", quadro: ["▸ Produto.buscar(7)"] },
    { parte: 1, titulo: "O Model aplica as regras", texto: "Busca no banco e calcula o desconto. A regra mora aqui e vale para o sistema todo.", quadro: ["preço: 200", "desconto de 10%", "▸ preço final: 180"] },
    { parte: 0, titulo: "O Controller escolhe a tela", texto: "Com o produto em mãos, ele decide qual View usar. Se não achasse, escolheria a de erro.", quadro: ["produto encontrado? sim", "▸ mostrar a View “produto”"] },
    { parte: 2, titulo: "A View monta a página", texto: "Ela só encaixa os dados no lugar. Nenhuma conta de desconto por aqui.", quadro: ["<h1>{nome}</h1>", "<p>R$ {precoFinal}</p>", "", "▸ Tênis", "▸ R$ 180"] },
    { parte: 2, titulo: "Trocar uma parte sem mexer nas outras", texto: "Quer um aplicativo além do site? Cria outra View. O Model continua igual.", quadro: ["           ┌ View do site", "Model ─────┤", "▸            └ View do aplicativo"] },
  ],
  palavras: [
    { nome: "Rota", papel: "A ligação entre um endereço e o Controller que cuida dele." },
    { nome: "Template", papel: "O molde de uma View, com espaços para os dados." },
    { nome: "Frameworks MVC", papel: "Laravel, Ruby on Rails, Spring MVC e ASP.NET Core MVC já vêm com essa divisão." },
    { nome: "Controller gordo", papel: "O erro mais comum: pôr regra de negócio no Controller. O lugar dela é o Model." },
  ],
  levar: "Pergunte a cada pedaço de código: isto é regra, tela ou coordenação? A resposta diz onde ele mora. MVC organiza bem sites e sistemas pequenos e médios. Quando as regras crescem muito, vale separar em mais camadas.",
};

export const hexagonal: Licao = {
  slug: "arquitetura-hexagonal",
  titulo: "Arquitetura",
  destaque: "hexagonal",
  intro: "Pense em um videogame. O console não sabe se você ligou um controle, um volante ou um teclado: basta encaixar na entrada certa. Aqui, o console são as regras do sistema, as entradas são as portas e o que você encaixa são os adaptadores.",
  partes: [
    { nome: "Quem chama", exemplo: "O controle", papel: "Adaptadores de entrada: site, aplicativo ou teste. Transformam um clique em um pedido para o núcleo.", desenho: "navegador" },
    { nome: "Núcleo", exemplo: "O console", papel: "As regras do negócio e as portas, que dizem o que o núcleo oferece e do que ele precisa.", desenho: "regras" },
    { nome: "Quem é chamado", exemplo: "A TV", papel: "Adaptadores de saída: banco, e-mail, pagamento. Cumprem o que uma porta pede.", desenho: "banco" },
  ],
  passos: [
    { parte: 1, titulo: "O núcleo vem primeiro", texto: "Ele tem a regra do pedido e mais nada. Não conhece banco, site nem framework.", quadro: ["núcleo:", "▸ finalizarPedido(itens)", "▸   total = soma dos itens + frete"] },
    { parte: 1, titulo: "Ele declara do que precisa", texto: "O pedido tem que ser guardado em algum lugar. O núcleo só descreve isso, em uma porta, sem dizer como.", quadro: ["porta Pedidos:", "▸   salvar(pedido)"] },
    { parte: 2, titulo: "Um adaptador se encaixa", texto: "Este sabe guardar no PostgreSQL. É ele que segue a porta do núcleo, e não o contrário.", quadro: ["porta Pedidos: salvar(pedido)", "", "▸ PedidosPostgres → INSERT INTO pedidos"] },
    { parte: 0, titulo: "Do outro lado, alguém chama", texto: "O site recebe o clique em “Comprar” e traduz para o núcleo.", quadro: ["POST /pedidos", "▸ finalizarPedido([tênis, boné])"] },
    { parte: 1, titulo: "O núcleo faz o trabalho", texto: "Calcula o total e pede para salvar, sem saber quem chamou nem onde vai ser guardado.", quadro: ["total = 250 + 15 = 265", "▸ pedidos.salvar(pedido)"] },
    { parte: 2, titulo: "Trocar o banco", texto: "Escreva outro adaptador e encaixe no lugar. As regras não mudam uma linha.", quadro: ["PedidosPostgres      (sai)", "▸ PedidosMongo         (entra)"] },
    { parte: 0, titulo: "Testar sem ligar nada", texto: "O teste ocupa o lugar do site, e uma lista na memória ocupa o do banco. Roda bem rápido.", quadro: ["teste → núcleo → lista na memória", "", "▸ total é 265? sim"] },
  ],
  palavras: [
    { nome: "Porta", papel: "Um contrato que pertence ao núcleo. Em muitas linguagens, é uma interface." },
    { nome: "Adaptador", papel: "O código que liga uma porta a algo concreto, como um banco ou um site." },
    { nome: "Portas e adaptadores", papel: "O outro nome desta arquitetura, criada por Alistair Cockburn. O hexágono é só o desenho: o número seis não tem significado." },
    { nome: "Inversão de dependência", papel: "O banco depende do que o núcleo pede, e não o núcleo do banco." },
  ],
  levar: "Dentro ficam as regras, fora fica o resto, e no meio há portas. Vale a pena quando há regras importantes e várias ligações com o mundo. Para um cadastro simples, é código a mais sem ganho.",
};

export const limpa: Licao = {
  slug: "arquitetura-limpa",
  titulo: "Arquitetura",
  destaque: "limpa",
  intro: "Imagine uma cebola. No centro está o que quase nunca muda: as regras do negócio. Nas cascas de fora está o que muda sempre: telas, bancos, ferramentas. A regra é uma só: a casca conhece o centro, mas o centro não conhece a casca.",
  partes: [
    { nome: "Ferramentas", exemplo: "A casca de fora", papel: "Framework, banco de dados, navegador. São detalhes que podem ser trocados.", desenho: "engrenagem" },
    { nome: "Adaptadores", exemplo: "Os tradutores", papel: "Convertem os dados entre o formato das ferramentas e o formato do sistema.", desenho: "roteador" },
    { nome: "Casos de uso", exemplo: "O que o sistema faz", papel: "Cada ação do sistema, passo a passo: finalizar pedido, cancelar pedido.", desenho: "documento" },
    { nome: "Entidades", exemplo: "O centro", papel: "As regras que existiriam mesmo sem computador, como o desconto de cliente fiel.", desenho: "regras" },
  ],
  passos: [
    { parte: 3, titulo: "Comece pelo centro", texto: "Cliente fiel ganha 10%. Essa regra valeria até em uma loja que anota tudo no papel.", quadro: ["entidade Pedido:", "▸ cliente fiel? desconto de 10%"] },
    { parte: 0, titulo: "Um pedido chega por fora", texto: "Ana clica em “Comprar”, e o framework recebe a mensagem da web.", quadro: ["▸ POST /pedidos  { \"itens\": [7, 9] }"] },
    { parte: 1, titulo: "O adaptador traduz", texto: "Tira o que é da web e entrega só o que interessa, em um formato simples.", quadro: ["POST /pedidos  { \"itens\": [7, 9] }", "▸ cliente: Ana, itens: 7 e 9"] },
    { parte: 2, titulo: "O caso de uso coordena", texto: "Ele conhece a ordem das coisas: montar o pedido, aplicar as regras e guardar.", quadro: ["finalizarPedido:", "▸ 1. montar o pedido", "▸ 2. aplicar as regras", "▸ 3. guardar"] },
    { parte: 3, titulo: "A entidade decide", texto: "Ana é cliente fiel, então o total cai. Ninguém de fora repete essa conta.", quadro: ["total: 200", "cliente fiel: sim", "▸ total final: 180"] },
    { parte: 1, titulo: "Na volta, traduz de novo", texto: "O caso de uso pede para guardar por meio de um contrato. O adaptador é quem fala com o banco.", quadro: ["contrato: guardar(pedido)", "▸ INSERT INTO pedidos …"] },
    { parte: 0, titulo: "A regra que segura tudo", texto: "O código de fora pode citar o de dentro. O de dentro nunca cita o de fora. Por isso dá para trocar a casca.", quadro: ["ferramentas", "▸ → adaptadores", "▸   → casos de uso", "▸     → entidades", "", "as setas só apontam para o centro"] },
  ],
  palavras: [
    { nome: "Regra de dependência", papel: "O nome dessa ideia de que as setas só apontam para dentro." },
    { nome: "O que têm em comum", papel: "Hexagonal e limpa protegem as regras do negócio e tratam banco e telas como peças que se trocam." },
    { nome: "Onde a hexagonal é diferente", papel: "Ela divide só em dentro e fora, e se preocupa com as portas entre os dois. Não diz como organizar o lado de dentro." },
    { nome: "Onde a limpa é diferente", papel: "Ela também organiza o lado de dentro: separa os casos de uso das entidades." },
    { nome: "E a de camadas?", papel: "Na forma mais comum, as regras dependem da camada de dados. Aqui a seta se inverte: os dados dependem das regras." },
    { nome: "De onde veio", papel: "Robert C. Martin juntou ideias de várias arquiteturas parecidas, entre elas a hexagonal." },
  ],
  levar: "Precisa só soltar as regras do banco e das telas? A hexagonal resolve com menos peças. Tem muitas regras e muitas ações diferentes? As divisões da limpa ajudam a achar cada coisa. Dá até para usar as duas juntas. E, se o sistema é pequeno, MVC ou camadas bastam: arquitetura boa é a que resolve o seu problema, não a que tem mais caixas.",
};

export const sql: Licao = {
  slug: "sql",
  titulo: "O básico de",
  destaque: "SQL",
  intro: "SQL é a linguagem para conversar com um banco de tabelas. Você diz o que quer, quase como uma frase em inglês, e o banco descobre como buscar.",
  partes: [
    { nome: "Você", exemplo: "Faz a pergunta", papel: "Ou o seu programa. Escreve um comando em SQL.", desenho: "codigo" },
    { nome: "Banco", exemplo: "Procura", papel: "Lê o comando, escolhe o melhor caminho e executa.", desenho: "engrenagem" },
    { nome: "Tabela", exemplo: "Guarda", papel: "Linhas e colunas. Cada linha é um registro, cada coluna é uma informação.", desenho: "banco" },
  ],
  passos: [
    { parte: 2, titulo: "Tudo começa com uma tabela", texto: "Esta guarda as vendas de uma loja. O id é um número que não se repete e identifica cada linha.", quadro: ["vendas", "", "id  cliente  produto  valor", "1   Ana      tênis    200", "2   Beto     boné     50", "3   Ana      meia     20"] },
    { parte: 0, titulo: "SELECT: ler", texto: "“Selecione produto e valor da tabela vendas.” O WHERE filtra: só as linhas da Ana.", quadro: ["▸ SELECT produto, valor", "▸ FROM vendas", "▸ WHERE cliente = 'Ana';"] },
    { parte: 1, titulo: "O banco responde com outra tabela", texto: "Só as linhas e as colunas que você pediu.", quadro: ["produto  valor", "▸ tênis    200", "▸ meia     20"] },
    { parte: 1, titulo: "Ele também faz contas", texto: "Quanto cada cliente gastou? O GROUP BY junta as linhas de cada um e o SUM soma.", quadro: ["SELECT cliente, SUM(valor)", "FROM vendas", "GROUP BY cliente;", "", "▸ Ana   220", "▸ Beto  50"] },
    { parte: 2, titulo: "INSERT: acrescentar", texto: "Uma venda nova vira uma linha nova.", quadro: ["INSERT INTO vendas", "  (id, cliente, produto, valor)", "VALUES (4, 'Beto', 'tênis', 200);", "", "▸ 4   Beto     tênis    200"] },
    { parte: 2, titulo: "UPDATE e DELETE: mudar e apagar", texto: "Cuidado com o WHERE: sem ele, o comando vale para a tabela inteira.", quadro: ["UPDATE vendas SET valor = 45", "▸ WHERE id = 2;", "", "DELETE FROM vendas", "▸ WHERE id = 3;"] },
  ],
  palavras: [
    { nome: "Chave primária", papel: "A coluna que identifica cada linha sem repetir, como o id." },
    { nome: "Chave estrangeira", papel: "Uma coluna que aponta para a linha de outra tabela. É assim que elas se ligam." },
    { nome: "JOIN", papel: "Juntar duas tabelas em uma resposta. A próxima lição mostra um." },
    { nome: "Índice", papel: "Como o índice de um livro: o banco acha a linha sem ler a tabela inteira." },
    { nome: "SQL injection", papel: "Um ataque em que alguém escreve SQL em um campo do site. Evite passando os valores como parâmetros, nunca colando texto no comando." },
    { nome: "SQL e GraphQL", papel: "SQL conversa com o banco. GraphQL conversa com a API, que por trás pode usar SQL." },
  ],
  levar: "SELECT lê, INSERT acrescenta, UPDATE muda e DELETE apaga. Com esses quatro você já faz muita coisa. E, antes de um UPDATE ou DELETE, rode um SELECT com o mesmo WHERE para ver o que vai ser atingido.",
};

export const nosql: Licao = {
  slug: "sql-e-nosql",
  titulo: "SQL",
  destaque: "e NoSQL",
  intro: "Um banco SQL é uma planilha bem organizada: toda linha tem as mesmas colunas. Um banco NoSQL pode ser uma pasta de fichas: cada ficha tem os campos de que precisa.",
  partes: [
    { nome: "Aplicação", exemplo: "Quem guarda", papel: "Precisa salvar e buscar dados. Pode usar os dois tipos.", desenho: "codigo" },
    { nome: "SQL", exemplo: "A planilha", papel: "Tabelas ligadas entre si, com regras firmes. PostgreSQL e MySQL são exemplos.", desenho: "banco" },
    { nome: "NoSQL", exemplo: "As fichas", papel: "Outros formatos, como documentos ou chave e valor. MongoDB e Redis são exemplos.", desenho: "documento" },
  ],
  passos: [
    { parte: 0, titulo: "Precisamos guardar um pedido", texto: "A Ana comprou um tênis e um boné. Onde fica essa informação?", quadro: ["▸ Ana: tênis, boné"] },
    { parte: 1, titulo: "Em SQL, tabelas ligadas", texto: "Cada assunto fica em uma tabela, e um número liga uma à outra. O nome da Ana aparece uma vez só.", quadro: ["clientes          itens", "id  nome          cliente  produto", "▸ 7   Ana           7        tênis", "▸                   7        boné"] },
    { parte: 1, titulo: "Juntar na hora de ler", texto: "O JOIN combina as tabelas. E o banco barra o que foge da regra, como um item de cliente que não existe.", quadro: ["SELECT nome, produto", "FROM clientes", "▸ JOIN itens ON itens.cliente = clientes.id"] },
    { parte: 2, titulo: "Em NoSQL, um documento só", texto: "Tudo o que é lido junto fica junto, em uma ficha parecida com JSON.", quadro: ["{", "  \"nome\": \"Ana\",", "▸   \"itens\": [\"tênis\", \"boné\"]", "}"] },
    { parte: 2, titulo: "Cada ficha pode ser diferente", texto: "Um campo novo entra sem mudar as outras. Em troca, é o seu código que precisa manter a ordem.", quadro: ["{ \"nome\": \"Ana\", \"itens\": [ … ] }", "▸ { \"nome\": \"Beto\", \"cupom\": \"OI10\" }"] },
    { parte: 0, titulo: "Qual escolher?", texto: "Depende de como os dados são usados. Muitos sistemas usam os dois.", quadro: ["pagamentos, estoque    → SQL", "sessões, cache         → chave e valor", "catálogo muito variado → documentos"] },
  ],
  palavras: [
    { nome: "SQL", papel: "A linguagem para conversar com bancos de tabelas." },
    { nome: "Transação", papel: "Tudo ou nada: ou o dinheiro sai de uma conta e entra na outra, ou nada acontece." },
    { nome: "Documento", papel: "Uma ficha com campos livres, como no MongoDB." },
    { nome: "Chave e valor", papel: "Um armário de gavetas com etiqueta: diga a chave e receba o valor. É o caso do Redis." },
  ],
  levar: "Na dúvida, comece com SQL: ele atende bem a maioria dos sistemas e protege os dados de erros. Vá para NoSQL quando tiver um motivo claro, não por moda.",
};
