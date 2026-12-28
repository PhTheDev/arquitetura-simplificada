export const nos = [
  { nome: "Cliente", papel: "Quem pede: o navegador ou o aplicativo na mão da pessoa.", exemplo: "GET /perfil" },
  { nome: "Servidor", papel: "Quem atende: confere o pedido, aplica as regras e monta a resposta.", exemplo: "200 OK" },
  { nome: "Banco de dados", papel: "Onde a informação fica guardada. Só o servidor fala com ele.", exemplo: "SELECT nome" },
];

/** `no` é onde a mensagem está. */
export const passos = [
  { no: 0, titulo: "O cliente pede", texto: "Você abre a página do perfil e o navegador envia GET /perfil." },
  { no: 1, titulo: "O servidor recebe", texto: "Ele confere quem está pedindo antes de fazer qualquer coisa." },
  { no: 2, titulo: "O servidor consulta o banco", texto: "Os dados do perfil são buscados. O cliente nunca acessa o banco direto." },
  { no: 1, titulo: "O servidor monta a resposta", texto: "Junta os dados e devolve um status, como 200 OK." },
  { no: 0, titulo: "O cliente mostra", texto: "O navegador desenha a tela com o que chegou e espera o próximo pedido." },
];
