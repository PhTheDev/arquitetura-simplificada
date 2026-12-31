import type { Licao } from "./tipos";

export const git: Licao = {
  slug: "git",
  titulo: "O básico de",
  destaque: "Git",
  intro: "Sabe quando a pasta vira trabalho_final, trabalho_final2 e agora_vai? O Git resolve isso: ele guarda o histórico do projeto, e você pode voltar a qualquer ponto.",
  partes: [
    { nome: "Sua pasta", exemplo: "Onde você edita", papel: "Os arquivos do projeto, do jeito que estão agora.", desenho: "codigo" },
    { nome: "Preparados", exemplo: "git add", papel: "As mudanças que você separou para a próxima foto. O nome técnico é staging.", desenho: "documento" },
    { nome: "Histórico local", exemplo: "git commit", papel: "As fotos do projeto, guardadas no seu computador.", desenho: "banco" },
    { nome: "Repositório remoto", exemplo: "git push", papel: "Uma cópia na internet, como no GitHub, para guardar e dividir com a equipe.", desenho: "servidor" },
  ],
  passos: [
    { parte: 0, titulo: "Você muda um arquivo", texto: "O Git percebe a mudança, mas ainda não guarda nada.", quadro: ["$ git status", "▸ modificado: login.js"] },
    { parte: 1, titulo: "Separa o que vai na foto", texto: "Com git add você escolhe quais mudanças entram. Dá para deixar algumas de fora.", quadro: ["▸ $ git add login.js", "pronto para o commit: login.js"] },
    { parte: 2, titulo: "Tira a foto", texto: "O commit guarda o estado do projeto com uma mensagem que explica o que mudou.", quadro: ["▸ $ git commit -m \"Corrige o login\"", "", "● Corrige o login   ← você está aqui", "● Cria a tela de login", "● Começa o projeto"] },
    { parte: 3, titulo: "Envia para a equipe", texto: "Com git push, seus commits vão para o repositório remoto. Até aqui, só você tinha.", quadro: ["▸ $ git push", "GitHub: 3 commits"] },
    { parte: 2, titulo: "Recebe o trabalho dos outros", texto: "Com git pull, os commits que os colegas enviaram chegam ao seu histórico e à sua pasta.", quadro: ["▸ $ git pull", "", "● Muda a cor do botão   ← da Ana", "● Corrige o login", "● Cria a tela de login"] },
    { parte: 0, titulo: "Testa uma ideia em separado", texto: "Um branch é uma linha paralela. Se a ideia der certo, você junta com merge. Se não der, apaga.", quadro: ["▸ $ git switch -c nova-ideia", "", "principal   ●──●──●", "                   \\", "nova-ideia          ●──●"] },
  ],
  palavras: [
    { nome: "Repositório", papel: "A pasta do projeto junto com todo o histórico dela." },
    { nome: "Conflito", papel: "Duas pessoas mudaram a mesma linha. O Git para e pede que alguém escolha." },
    { nome: "Pull request", papel: "Um pedido para juntar o seu branch, em que a equipe revisa antes." },
    { nome: "Git e GitHub", papel: "Git é a ferramenta que roda no seu computador. GitHub é um site que guarda repositórios Git." },
  ],
  levar: "Faça commits pequenos, com mensagens claras. E nunca coloque senha em um commit: mesmo que você apague o arquivo depois, ela continua no histórico.",
};
