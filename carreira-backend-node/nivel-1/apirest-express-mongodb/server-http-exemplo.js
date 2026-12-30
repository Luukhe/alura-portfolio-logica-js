// HTTP é nativo do Node
import http from "http";

// Essa sintaxe de nome de variável toda em maiúscula normalmente acontece quando queremos passar informações fixas/estáticas (provavelmente, variáveis HARD CODED).
// * A PORTA 3000 É A PORTA DE COMUNICAÇÃO QUE VAI SER UTILIZADA NESSA API
const PORT = 3000;



// Apenas a BARRA "/": Significa a "ROTA BASE", que não disponibiliza nenhum recurso (ou, no caso, nenhum link para outro canto) específico.
// COMO FUNCIONA: Diz-se então, no conjunto chave/valor, que quando a ROTA BASE/URL BASE for acessada, exibirá o valor que está contido (Curso de Node.js, no caso)
// ******** PASSANDO A INFORMAÇÃO DA ROTA: A informação das rotas deve ser passado (ATÉ O MOMENTO) para DENTRO DO "CREATESERVER", COMO PARÂMETRO DE "RES.END"
// ***** CHAVE E VALOR: A chave indica o RECURSO (link, url), enquanto o valor indica o CONTEÚDO DA PÁGINA REFERENTE AO LINK/RECURSO. Ou seja, o que quer que esteja como valor, será o conteúdo da página indicado para o recurso/link que está nas chaves.
// O NAVEGADOR faz um REQUISIÇÃO para o servidor quando acessa alguma URL/recurso
// A variável rotas, no caso até então, guardará ROTAS PRÉ DEFINIDAS para diferentes cantos, onde o cliente poderá acessar por meio da requisição na URL (posteriormente capturada por "req.url", para que seja comparada às rotas inseridas na variável rotas e retornando a página requisitada) 
const rotas = {
    "/": "Curso de Node.js",
    "/livros": "Entrando na rota de livros",
    "/autores": "Entrando na rota de autores"
};



// O método createServer pede uma callback como parâmetro, que recebe DOIS ARGUMENTOS PADRÕES: req e res (REQUEST E RESPONSE)
// req e res são, na verdade, nomes PADRÕES para SEMPRE que quisermos nos referir a REQUISIÇÕES E RESPOSTAS (request e response) no código de modo geral, e não apenas para esse método.
const server = http.createServer((req, res) => {
    
    // writeHead na verdade se refere a um Header (cabeçalho), Header esse de uma REQUISIÇÃO HTTP (pelo que eu entendi, monta o header)
    res.writeHead(200, { "Content-Type": "text/plain" });

    // *** RES.END: No módulo http do Node.js, o método res.end() é o responsável por sinalizar ao servidor que todos os cabeçalhos e o corpo da resposta foram enviados, encerrando oficialmente o ciclo da requisição-resposta. Pense nele como o ponto final da comunicação com o cliente (como o navegador ou o Postman). O res.end() também aceita um argumento opcional para enviar o último pedaço de dado.
    // ENCERRA A REPOSTA: Ele avisa o cliente que os dados acabaram. Se você não chamar o res.end(), a requisição ficará "pendurada" (o navegador continuará exibindo o ícone de carregamento indefinidamente até atingir um timeout).
    // NOTA: Qualquer tentativa de usar res.write() ou res.writeHead() após chamar res.end() resultará em um erro.

    // *** REQ.URL: No módulo http do Node.js, o parâmetro req representa a requisição feita pelo cliente. A propriedade req.url GUARDA UMA STRING COM O CAMINHO (path) E A STRING DE CONSULTA (query string) da URL acessada. Ele não inclui o protocolo (como http://), nem o domínio/host (como localhost ou meusite.com), nem a porta. Ele começa a partir da barra (/) que vem após o domínio.
    // EXEMPLO: se o seu servidor estiver rodando em http://localhost:3000 e o cliente fizer uma requisição para: http://localhost:3000/produtos/detalhes?id=42&categoria=eletronicos, o valor armazenado em "req.url" será exatamente: /produtos/detalhes?id=42&categoria=eletronicos
    
    // Esse console log irá mostrar cada requisição feita no servidor. Através do método createServer, toda vez que o servidor HTTP receber uma requisição, a função de callback passada para o método será executada.
    // console.log('Requisição:', req.url)

    // Não é obrigatório que todo o conteúdo da página esteja exclusivamente dentro do res.end(). O res.end() aceita um argumento opcional para enviar o último pedaço de dado, mas o corpo da resposta (body) pode ser construído de várias formas antes dele.
    // O res.end() é obrigatório para fechar a conexão. O conteúdo em si pode ser enviado antes (via res.write()), diretamente dentro dele (como argumento do res.end()), ou através de streams (pipe).
    res.end(rotas[req.url]);

    // ****** LEMBRAR: A rota consegue ser "acessada" (quando, na verdade, não está sendo de fato "acessada") pois é apenas o CONTEÚDO que está contido em chave-valor, no "dicionário-objeto" ROTAS, que estará sendo passado através de "req.url", que buscará o valor contido na chave. O res.end() não sabe o que é uma "rota", ele só aceita dados (como uma string, um Buffer ou um objeto stream) para enviar como corpo da resposta HTTP. Quem faz a "mágica" de associar a URL ao conteúdo correto é a notação de colchetes do objeto JavaScript (rotas[req.url]).
    // EM RESUMO: o res.end() não "interpreta" a rota, ele apenas está acessando o valor contido na chave do "dicionário-objeto" ROTAS, onde a chave tem seu valor acessado através de "req.url" que, por sua vez, provém da requisição feita pelo cliente na URL.
    // O fluxo acontece exatamente nessa ordem:
    // 1. O cliente faz a requisição na URL e o Node.js armazena esse caminho em req.url.
    // 2. O objeto rotas (o dicionário) usa esse caminho como chave para buscar o conteúdo correspondente.
    // 3. O res.end() apenas recebe o texto que foi encontrado e o envia de volta como resposta.

    // Caso o cliente (navegador, por exemplo) tente acessar um recurso (link, url) não configurado (que não tenha uma rota/link atrelada), mostrará uma página sem conteúdo, pois não foi atrelado nenhum conteúdo àquela rota/recurso. Nesse caso, provavelmente configura-se uma página específica para rotas/links que não constam no projeto, para indicar um erro ao tentar acessar aquele link que está errado. Se você tentasse acessar uma rota que não existe no objeto (por exemplo, /contato), rotas[req.url] retornaria undefined, e o res.end(undefined) apenas encerraria a requisição sem enviar conteúdo.
});


// Listen é um termo muito utilizado quando trabalhamos com EVENTOS. O evento acontecendo aqui seria, por exemplo, a CONEXÃO: onde alguém se conectou ao servidor para, por exemplo, fazer requisições
// Recebe dois parâmetros
// Primeiro param: O número da PORTA onde a conexão acontecerá (que, no caso, é 3000)
// Segundo param: função callback que não precisa receber parâmetro
// Executando o servidor: simplesmente usa-se "node server.js" (posteriormente alterado para npm run dev, por causa da instalação da biblioteca nodemon)
// Tendo feito isso, o servidor estará no ar e estará recebendo requisições na porta indicada (PORT, que é 3000)
server.listen(PORT, () => {
    console.log(`Servidor ouvindo na porta ${PORT}.`)
});







// *** O PRODUTO FINAL da API é, afinal de contas, um CONJUNTO DE ENDEREÇOS HTTP/LINKS/ROTAS!!!




// ************************** No módulo nativo http do Node.js, **SE VOCÊ QUISER CRIAR ROTAS APENAS USANDO O MÓDULO NATIVO, VOCÊ PRECISA INSPECIONAR MANUALMENTE O QUE O CLIENTE PEDIU usando if/else ou switch. Exemplo:

// const http = require('http');

// const servidor = http.createServer((req, res) => {
//   // Aqui você está criando manualmente a "lógica de rotas"
//   if (req.url === '/home' && req.method === 'GET') {
//     res.end('Bem-vindo à Home!');
//   } else if (req.url === '/usuarios' && req.method === 'GET') {
//     res.end('Lista de usuários');
//   } else {
//     res.statusCode = 404;
//     res.end('Página não encontrada');
//   }
// });

// servidor.listen(3000); // O servidor começa a escutar na porta 3000

// O .createServer() cria a base/infraestrutura que recebe as requisições, enquanto as rotas (endpoints) são os caminhos específicos que você define para direcionar essas requisições para o código correto.






// LEMBRAR: A partir da primeira instalação de uma biblioteca externa, a pasta "node_modules" é criada e deverá ser ignorada no gitignore.

// ********** BIBLIOTECA IMPORTANTÍSSIMA: NODEMON
// É uma biblioteca muito conhecida para AMBIENTES DE TESTES, para DESENVOLVEDORES utilizarem. Sua principal função é monitorar os arquivos do seu projeto e reiniciar automaticamente o servidor sempre que detectar qualquer alteração no código. Com o nodemon, não será necessário reiniciar o servidor a cada vez que uma alteração for feita, pois ele já o faz automaticamente e nos deixando apenas com a atualização da página.

// INSTALANDO: npm install nodemon
// PARA ATUALIZAR/INSTALAR A ÚLTIMA VERSÃO: npm install nodemon@latest
// PARA INSTALAR UMA VERSÃO ESPECÍFICA: npm install nodemon@versão que quiser

// Configuração no package.json:
// "scripts": {
//   (geralmente, nessa linha fica "test", configura a linha do nodemon abaixo dessa)
//   "dev": "nodemon server.js"
// }

// nodemon server.js indica que o nodemon estará sendo utilizado para o arquivo SERVER.JS (ou seja, sujeito à troca, caso necessário)
// ********** NOTA: A PARTIR DESSA INSTALAÇÃO, O SERVIDOR DEVERÁ RODAR COM O COMANDO: npm run dev (onde "dev" é a referencia em SCRIPTS, o que leva a pensar que podemos executar scripts no terminal configurando/referenciando a parte de scripts no package.json)

// npm run dev:
// 1. npm: Quando você digita npm, você está chamando o gerenciador para dizer: "Ei, quero que você faça algo relacionado ao gerenciamento deste projeto".
// *** 2. run: O que faz: Ele é um subcomando do npm que avisa: "Vá até o arquivo package.json, abra a seção scripts e execute o script customizado que eu vou te passar a seguir" (que, no caso do projeto aqui, é "dev").
// NOTA: Para alguns comandos muito tradicionais (como npm start ou npm test), o npm já sabe o que fazer e você pode omitir o run. Mas para nomes personalizados que você inventa (como dev, build, start-server), a palavra run é obrigatória para o npm saber que você está procurando um script seu.
// 3. dev: É o nome do script que você mesmo (ou o seu professor) escolheu e cadastrou dentro do objeto "scripts" no arquivo package.json.