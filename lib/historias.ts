/** Por que cada lição existe, contado antes da explicação. A chave é o fim do href. */
export const historias: Record<string, string[]> = {
  computador: [
    "Imagine alguém que quer projetar prédios, mas nunca viu um tijolo. Dá para desenhar plantas bonitas, só que na primeira obra nada fica de pé. Com software é igual: antes de falar de arquitetura, precisamos conhecer o material, e o nosso material é o computador.",
    "Você não precisa saber montar um. Precisa saber quais são as partes e o que cada uma faz. Mais para a frente, quando um sistema estiver lento ou perder dados, a explicação quase sempre vai estar em uma dessas peças.",
  ],
  processador: [
    "Na lição anterior, o processador apareceu como o cozinheiro que faz tudo. Mas o que ele faz, de verdade? Muita gente programa por anos achando que ele “entende” o programa. Ele não entende: só obedece ordens minúsculas, muito rápido.",
    "Saber disso muda o jeito de pensar. Você passa a ver por que um código faz o mesmo trabalho em um segundo e outro em um minuto, e por que comprar um servidor mais forte nem sempre resolve.",
  ],
  memoria: [
    "Você já deixou trinta abas abertas e viu o computador se arrastar? Ou perdeu um texto porque a luz caiu antes de salvar? As duas histórias têm a mesma personagem: a memória.",
    "Todo programa que você criar vai morar nela enquanto estiver aberto. Entender o que fica ali, e o que some, é a base para falar de cache, de banco de dados e de servidores que atendem muita gente.",
  ],
  "sistema-operacional": [
    "Agora temos um processador rápido, uma memória disputada e vários programas querendo os dois ao mesmo tempo. Sem alguém para organizar, seria uma cozinha com dez cozinheiros e um fogão só.",
    "Esse alguém é o sistema operacional. Vale conhecer porque todo site roda em cima de um, e porque ele é um ótimo primeiro exemplo de arquitetura: uma camada no meio que esconde a bagunça de quem está em cima.",
  ],
  "linguagem-de-programacao": [
    "Os primeiros programadores conversavam com a máquina usando números. Um erro em um dígito e tudo parava. Alguém pensou: e se a gente escrevesse de um jeito humano, e um programa traduzisse para a máquina?",
    "Foi assim que nasceram as linguagens de programação. Aqui você não vai decorar comandos. Vai entender o que acontece entre o texto que você escreve e o resultado na tela, e isso vale para qualquer linguagem que você escolher depois.",
  ],
  git: [
    "É sexta-feira, o site funcionava, você mudou “só uma coisinha” e tudo parou. O que mudou? Ninguém lembra. Agora imagine cinco pessoas mexendo nos mesmos arquivos ao mesmo tempo.",
    "O Git existe para esse dia. Ele aparece aqui, nos fundamentos, porque serve para qualquer projeto, em qualquer linguagem. Quem sabe voltar atrás perde o medo de experimentar.",
  ],
  "cliente-servidor": [
    "Até aqui, tudo aconteceu dentro de um computador só. Mas quando você abre uma rede social, as fotos não estão no seu celular. Estão em outra máquina, talvez em outro país, e chegam quando você pede.",
    "Essa divisão entre quem pede e quem atende é a base de quase tudo na web. As próximas lições são, no fundo, detalhes desta conversa. Por isso ela vem primeiro.",
  ],
  internet: [
    "Já sabemos que um lado pede e o outro atende. Mas como o pedido atravessa a cidade, ou o oceano, e chega à máquina certa? Parece mágica, até você ver que é um serviço de entregas.",
    "Isso importa porque entregas atrasam e se perdem. Quem entende o caminho para de achar que a rede sempre funciona e começa a criar sistemas que aguentam o tranco.",
  ],
  "dominio-dns-url": [
    "Os pacotes viajam usando números, mas você provavelmente nunca digitou um número para abrir um site. Alguém está traduzindo os nomes nos bastidores, o tempo todo.",
    "Quando esse tradutor falha, o site parece fora do ar mesmo com o servidor funcionando. E no dia em que você publicar o seu próprio site, o domínio e o DNS serão das primeiras coisas a configurar.",
  ],
  http: [
    "O caminho existe e o endereço foi encontrado. Os dois lados estão prontos para conversar, mas em que idioma? Se cada site inventasse o seu, você precisaria de um navegador para cada um.",
    "O HTTP é o idioma que todos combinaram usar. Quem aprende a ler essas mensagens consegue descobrir por que uma página não abre, em vez de ficar tentando adivinhar.",
  ],
  "servidor-web": [
    "Falamos várias vezes que “o servidor responde”. Mas quem, exatamente, está do outro lado? Não é uma pessoa nem uma caixa misteriosa: é um programa, em um computador, esperando alguém chamar.",
    "Conhecer esse programa tira o mistério de colocar um site no ar. E já traz uma pergunta de arquitetura: o que dá para deixar pronto e o que precisa ser feito na hora?",
  ],
  "tipos-de-servidor": [
    "Seu site ficou pronto e funciona no seu computador. Mas, quando você fecha o notebook, ele some para todo mundo. Ele precisa morar em um computador que nunca desliga. Qual, e onde?",
    "Essa é uma das primeiras decisões de quem coloca um sistema no ar, e ela mexe com o preço, com o trabalho do dia a dia e com o que acontece quando algo quebra. Conhecer as opções evita pagar caro demais ou ficar na mão.",
  ],
  cache: [
    "Imagine responder à mesma pergunta mil vezes por dia, fazendo a conta inteira em todas elas. Em algum momento você anotaria a resposta em um papel e deixaria na mesa. Você acabou de inventar o cache.",
    "É um dos truques mais usados para deixar sistemas rápidos, e também um dos que mais confundem: sabe quando você muda o site e continua vendo a versão velha? Quase sempre é ele. Vale entender os dois lados.",
  ],
  redes: [
    "Você já viu as peças separadas: a internet, o DNS, o HTTP, o servidor, o cache. Agora é hora de juntar tudo em uma história só, do clique até a página aparecer.",
    "“O que acontece quando você digita um endereço e aperta Enter?” é uma pergunta clássica de entrevista de emprego. Mais do que isso, é o mapa que mostra onde procurar quando algo dá errado no caminho.",
  ],
  "http-e-https": [
    "Você está no aeroporto, conecta no Wi-Fi grátis e entra na sua conta. A mensagem com a sua senha passa por aparelhos que você não conhece, de donos que você nunca viu. Quem consegue ler?",
    "Essa pergunta abre a parte de segurança. Ela vem agora, junto dos fundamentos, porque segurança não é um enfeite para o final do projeto: é uma escolha que se faz desde a primeira página.",
  ],
  "autenticacao-e-autorizacao": [
    "O caminho está protegido, ninguém lê a conversa. Mas o servidor ainda tem um problema: alguém chega dizendo que é a Ana. É mesmo? E, se for, ela pode ver os dados do Beto?",
    "São duas perguntas diferentes, e confundir as duas causa muitas falhas em sistemas reais. Se o seu sistema tiver login, você vai ter que responder às duas.",
  ],
  "cookie-e-sessao": [
    "A Ana provou quem é e entrou. Ela clica em outra página e, como vimos, o HTTP já esqueceu dela. Seria preciso digitar a senha a cada clique, e ninguém usaria um site assim.",
    "Cookies e sessões resolvem isso. Eles também explicam aqueles avisos de cookies em tantos sites, e um tipo de ataque em que roubam a sua conta sem nem saber a sua senha.",
  ],
  cors: [
    "Um dia você vai fazer uma página que busca dados em outro endereço. No teste direto funciona, mas no navegador surge uma mensagem vermelha falando de CORS. Acontece com quase todo mundo que faz sites.",
    "Muita gente copia uma solução da internet sem entender e acaba abrindo uma porta que deveria ficar fechada. Entender agora economiza uma tarde de raiva, e talvez um problema sério.",
  ],
  "vpn-e-firewall": [
    "Até agora protegemos a mensagem e a conta. Falta proteger o prédio. Uma empresa tem sistemas que ninguém de fora deveria nem conseguir tentar abrir, mas os funcionários também trabalham de casa.",
    "É aí que entram o firewall e a VPN. Saber o que cada um faz ajuda a decidir uma coisa importante em qualquer arquitetura: o que fica exposto para o mundo e o que fica escondido.",
  ],
  "o-que-e-api": [
    "Um aplicativo de entrega mostra um mapa, recebe pagamento e avisa quando o pedido sai. A empresa construiu o mapa e o banco? Em geral, não. Ela pede a outros sistemas que já sabem fazer isso.",
    "Esses pedidos entre programas passam por APIs. Este é o ponto em que você deixa de pensar em um programa sozinho e começa a pensar em sistemas que conversam, que é onde a arquitetura fica interessante.",
  ],
  json: [
    "Dois programas querem conversar, mas um foi escrito em Java e o outro em JavaScript. Cada um guarda os dados do seu jeito. É como duas pessoas de países diferentes: elas precisam de uma língua em comum.",
    "Hoje, na web, essa língua costuma ser o JSON. Você vai encontrá-lo em respostas de APIs, em arquivos de configuração e até em bancos de dados. É rápido de aprender e aparece em todo lugar.",
  ],
  "metodos-e-status": [
    "Imagine um balcão onde todo mundo só diz “produto 7”. Quer ver? Comprar? Jogar fora? E o atendente só responde “pronto”, mesmo quando deu errado. Seria um caos.",
    "Os métodos e os códigos de status acabam com essa confusão. O famoso erro 404 é um deles. Quando você souber ler os outros, vai descobrir bem mais rápido de que lado está o problema.",
  ],
  "api-rest": [
    "Agora você já sabe pedir e entender a resposta. Mas imagine uma empresa em que cada pessoa criou endereços do seu jeito: /buscarLivro, /pega_autor, /LivrosListar2. Cada API nova vira um quebra-cabeça.",
    "REST é um acordo para organizar isso. Vale aprender porque boa parte das APIs que você vai usar segue essa ideia, e porque ele ensina algo que serve para toda arquitetura: ser previsível costuma valer mais do que ser criativo.",
  ],
  "paginacao-e-filtro": [
    "O sistema ficou pronto, testado com dez produtos, uma maravilha. Um ano depois são cinquenta mil, e a tela de produtos leva um minuto para abrir. Ninguém mexeu no código. O que aconteceu?",
    "Aconteceu que os dados cresceram. É uma surpresa comum em sistemas reais, e fácil de evitar quando se pensa nela desde o começo.",
  ],
  "versionamento-de-api": [
    "Sua API é um sucesso: três aplicativos dependem dela. Você troca o nome de um campo, coisa pequena, e no minuto seguinte os três param de funcionar no celular de milhares de pessoas.",
    "Mudar é inevitável, quebrar os outros não é. Esta lição trata de uma preocupação que acompanha quem cuida de arquitetura: como melhorar um sistema enquanto ele está sendo usado.",
  ],
  graphql: [
    "Uma tela de celular precisa só do nome e da foto de uma pessoa. A API devolve quarenta campos e ainda pede mais três viagens para completar a tela. No 4G ruim do ônibus, isso dói.",
    "O GraphQL nasceu no Facebook para resolver esse tipo de problema no aplicativo de celular. Apesar do nome parecido, ele não é um tipo de SQL: o GraphQL é um jeito de pedir dados a uma API, e o SQL, que tem uma lição própria em Dados, é o jeito de pedir dados a um banco.",
  ],
  camadas: [
    "Você já conhece as peças: computador, rede, servidor, API. Agora vem a pergunta que dá nome a este site: como organizar o código de um sistema para ele não virar um novelo?",
    "Imagine uma mudança simples, como a cor de um botão, quebrando o cálculo do frete. Acontece quando tudo está misturado. Separar em camadas é uma das primeiras respostas para isso, e ajuda a entender as outras arquiteturas.",
  ],
  mvc: [
    "Um site começa com uma página só. Nela, o mesmo arquivo busca no banco, calcula o desconto e desenha a tela. Funciona. Aí vêm dez páginas, e a regra do desconto está copiada em sete delas. Em qual está a versão certa?",
    "O MVC surgiu no fim dos anos 1970 para separar esses papéis, e segue vivo em muitas ferramentas populares. É um ótimo primeiro padrão porque responde a uma pergunta de todo dia: onde eu coloco este código?",
  ],
  "arquitetura-hexagonal": [
    "A loja cresceu. O chefe pede três coisas: trocar o banco de dados, vender também por aplicativo e testar o cálculo do frete sem precisar ligar o sistema inteiro. Você abre o código e descobre que a regra do frete chama o banco diretamente, em vinte lugares.",
    "O MVC separou a tela das regras, mas as regras ainda podem ficar presas ao banco e às ferramentas. A arquitetura hexagonal ataca exatamente isso: deixa o coração do sistema livre, e o resto vira peça que se troca.",
  ],
  "arquitetura-limpa": [
    "Ferramentas envelhecem. O framework da moda de hoje pode ser o problema de daqui a cinco anos. Mas a regra “cliente fiel ganha 10% de desconto” continua igual, com qualquer ferramenta.",
    "A arquitetura limpa parte dessa ideia: o que muda pouco fica protegido do que muda muito. Ela é parente próxima da hexagonal, e muita gente confunde as duas. No fim desta lição, você vai saber o que elas têm em comum e onde se separam.",
  ],
  sql: [
    "Uma loja anota as vendas em um caderno. No começo, basta folhear. Com cem mil vendas, alguém pergunta: “quanto a Ana gastou em março?”. Boa sorte com o caderno.",
    "O SQL é o jeito de fazer essa pergunta a um banco de dados e ter a resposta na hora. Ele existe desde os anos 1970 e continua em uso em bancos, lojas, hospitais e aplicativos. Poucas coisas que você aprender agora vão durar tanto.",
  ],
  "sql-e-nosql": [
    "Você viu como conversar com um banco de tabelas. Mas nem todo dado cabe bem em uma tabela: pense em um catálogo com sapatos, geladeiras e livros, cada um com informações bem diferentes.",
    "A escolha de onde guardar os dados é uma das mais difíceis de desfazer. Trocar a cor do site leva um minuto. Trocar o banco de um sistema em uso pode levar meses. Vale conhecer as opções antes.",
  ],
  docker: [
    "Seu projeto funciona perfeitamente. Você manda para uma colega e não abre: ela tem outra versão da linguagem, falta um programa, o sistema é diferente. Vocês passam a tarde comparando computadores em vez de criar.",
    "Antigamente, no transporte de carga, cada produto era embarcado de um jeito, até surgir o contêiner, uma caixa padrão que passa do navio para o trem e para o caminhão. O Docker trouxe essa ideia para o software, e por isso aparece em tantos projetos.",
  ],
};
