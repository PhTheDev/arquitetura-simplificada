export const nos = ["DNS", "Seu navegador", "Servidor do site"];

/**
 * `no` é onde a mensagem está. `tela` é o quanto o navegador já montou:
 * 0 endereço, 1 IP, 2 conexão, 3 cadeado, 4 HTML, 5 DOM, 6 página pintada.
 */
export const passos = [
  { no: 1, tela: 0, titulo: "Você clica ou digita o endereço", texto: "O navegador lê a URL: o protocolo (https), o nome do site (exemplo.com) e o caminho (/). Antes de usar a rede, ele olha se já tem a resposta guardada em cache." },
  { no: 0, tela: 1, titulo: "DNS: qual é o IP?", texto: "Computadores se acham por número, não por nome. O navegador pergunta ao DNS e recebe um endereço como 203.0.113.10." },
  { no: 2, tela: 2, titulo: "TCP: abrir a conexão", texto: "Três mensagens: “posso falar?” (SYN), “pode, está me ouvindo?” (SYN-ACK) e “estou” (ACK). O TCP garante que os pedaços cheguem completos e em ordem." },
  { no: 2, tela: 3, titulo: "TLS: combinar o segredo", texto: "O servidor mostra um certificado que prova quem ele é, e os dois criam uma chave. Daí em diante ninguém no caminho lê o conteúdo. É o “s” de https. No HTTP/3, esta etapa e a anterior acontecem juntas, sobre QUIC." },
  { no: 2, tela: 3, titulo: "HTTP: fazer o pedido", texto: "O navegador envia GET / com cabeçalhos: que site quer, que formatos aceita, quais cookies tem." },
  { no: 1, tela: 4, titulo: "Chega o HTML", texto: "O servidor responde 200 OK e manda o HTML em vários pacotes. O navegador começa a ler antes de receber tudo." },
  { no: 1, tela: 5, titulo: "Montar o DOM", texto: "Cada tag vira um nó de uma árvore, o DOM. É essa árvore, e não o texto, que o JavaScript enxerga e altera." },
  { no: 2, tela: 5, titulo: "Buscar o resto", texto: "O HTML aponta para CSS, JavaScript e imagens. Cada um é um novo pedido, em geral reaproveitando a mesma conexão." },
  { no: 1, tela: 6, titulo: "Desenhar na tela", texto: "DOM e estilos se juntam, o navegador calcula o tamanho e a posição de cada coisa (layout) e pinta os pixels." },
];
