export const camadas = [
  { nome: "Apresentação", papel: "Recebe o pedido e mostra a resposta: telas, botões, rotas HTTP.", exemplo: "O formulário “Criar conta”" },
  { nome: "Aplicação", papel: "Coordena o caso de uso: o que acontece, e em que ordem.", exemplo: "cadastrarUsuario()" },
  { nome: "Domínio", papel: "Guarda as regras do negócio, sem saber de tela nem de banco.", exemplo: "“E-mail não pode se repetir”" },
  { nome: "Dados", papel: "Salva e busca informação: banco, arquivos, serviços externos.", exemplo: "INSERT INTO usuarios" },
];

/** A viagem de um pedido: desce as quatro camadas e a resposta sobe. */
export const passos = [
  { camada: 0, titulo: "O pedido chega", texto: "A pessoa preenche o formulário e clica em “Criar conta”." },
  { camada: 1, titulo: "O caso de uso começa", texto: "A aplicação recebe os dados e organiza o cadastro." },
  { camada: 2, titulo: "A regra é conferida", texto: "O domínio decide se esse cadastro é permitido." },
  { camada: 3, titulo: "Os dados são gravados", texto: "A camada de dados salva o novo usuário no banco." },
  { camada: 2, titulo: "Volta uma entidade", texto: "O domínio devolve um usuário válido, não uma linha de tabela." },
  { camada: 1, titulo: "O caso de uso termina", texto: "A aplicação monta o resultado: deu certo ou não." },
  { camada: 0, titulo: "A resposta aparece", texto: "A tela mostra “Conta criada”. Cada camada falou só com a vizinha." },
];
