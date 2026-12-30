import express from 'express';
import conectaDatabase from './config/dbConnect.js';





// ******************** NOTA **************************
// Esse arquivo é um exemplo utilizando um ARRAY para SIMULAR UM BANCO DE DADOS. Optei por mantê-lo a fim de preservar as observações e as lógicas criadas. O arquivo que utiliza uma database real é o "appMongoDBMongoose.js".









// Vira uma instância de mongoose.connection (pois o mesmo está sendo retornado a partir dessa função, no arquivo dbConnect)
// O método que faz a conexão ao banco de dados também está na função
const conexao = await conectaDatabase();

// Método de EVENTO: Normalmente, métodos em JS que possuem "on" estão relacionados a algum evento. (OBSERVAÇÕES MAIS COMPLETAS SOBRE O MÉTODO ESTÃO NO ARQUIVO DBCONNECT).
// O método receberá como primeiro parâmetro uma string representando o TIPO de evento que deverá ser monitorado (existe uma lista com os parâmetros de string, possíveis eventos que podem ser passados para serem monitorados).
// Monitora-se um erro de conexão antes de propriamente monitorar a conexão estabelecida
conexao.on('error', (erro) => {
    console.error('Erro de conexão', erro);
});

// Da mesma forma que .on(), once também é um método de evento, mas que é ativado apenas UMA vez, como o próprio nome do método sugere. Once também usa a mesma lista de strings para serem passadas ao primeiro parâmetro que o .on()
// (O MongoDB é o banco de dados e o Mongoose é a biblioteca que faz essa interface entre o Mongo e a nossa API)
conexao.once('open', () => {
    console.log('Conexão com o banco de dados estabelecida com sucesso.')
})

const app = express();

// **** MIDDLEWARE DE PARSE: O Express, por si só, não faz o parse automático do corpo da requisição. Se você acessar req.body numa rota POST sem express.json(), verá undefined (a menos que outro middleware, como express.text() ou express.raw(), tenha sido usado). O corpo da requisição chega como um STREAM (Readable), e req.body não vem preenchido por padrão (ele começa como undefined). Ele só vira um objeto JavaScript dentro de req.body depois que um middleware — como o express.json() — lê os pedaços (chunks) desse stream, junta o texto e faz o JSON.parse(). Esse middleware escuta os eventos de dados do stream "req", monta a string (em UTF-8) e executa JSON.parse() por baixo dos panos: Se o JSON for válido e o Content-Type for compatível (como application/json), req.body passa a ser o objeto/array JavaScript já convertido. Se o JSON for malformado (ex.: vírgula sobrando ou aspas erradas), o parser dispara um erro (SyntaxError), que o Express trata como erro HTTP 400 Bad Request.
// NOTA: Deve ser colocado antes da criação de qualquer rota, pois quando uma requisição é feita, o parse será feito primeiro, antes da função callback da rota configurada, fazendo com que um req.body seja montado para ser usado na mesma funlão callback
app.use(express.json());

const livros = [
    {
        id: 1,
        titulo: 'A'
    },
    {
        id: 2,
        titulo: 'B'
    }
];

// NOTA: Fiz meu exemplo usando find. Na aula, foi usado o findIndex. Logo, usando o findIndex, seria necessário, na response, enviar livros[index]
function buscaLivro(id) {
    return livros.find(livro => livro.id === Number(id))
};


app.get('/', (req, res) => {
    res.status(200).send('Curso de Node.js')
});

app.get('/livros', (req, res) => {
    console.log('bateu em livros');
    res.status(200).json(livros);
});

// LEMBRETE: Para acessar a rota, a url deve ser: /livros/1 (onde 1 seria o ID), e não "?id=1"
// NOTA: Qualquer termo poderia ser passado ao parâmetro
app.get('/livros/:id', (req, res) => {
    // Também funciona:
    // const livro = livros.find(livro => livro.id === parseInt(req.params.id));

    // NOTA: Caso a função utilizasse o método "findIndex" (como foi feito na aula, eu que usei find) ao invés de "find", a variável (que, a fim de melhorar o contexto, deveria ser renomeada para index) guardaria o INDEX do objeto pesquisado e, portanto, dentro de json(), deveria-se assinalar o array livros com seu index (livros[index]) que foi retornado.
    const livro = buscaLivro(req.params.id);
    res.status(200).json(livro);
});

app.post('/livros', (req, res) => {
    // console.log(req.body);
    livros.push(req.body);
    res.status(201).send('Objeto criado com sucesso!');
});

app.put('/livros/:id', (req, res) => {
    // Vide exemplo do get por ID acima, também poderia ter aplicado a mesma lógica do findIndex (que foi utilizada na aula) aqui
    const livro = buscaLivro(req.params.id);
    livro.titulo = req.body.titulo;
    res.status(200).json(livros);
});

app.delete('/livros/:id', (req, res) => {
    // Já nesse caso, foi melhor usar "findIndex" (ao invés de find), pois o método splice pede o index.
    const index = livros.findIndex(livro => livro.id === parseInt(req.params.id));
    livros.splice(index, 1);
    res.status(200).json(livros);
});


export default app;










// procurar sobre: .send vs .json

// RES: É o objeto de resposta (response) do Express. É através dele que configuramos o que o nosso servidor vai devolver para o cliente.


// **** HTTP VS EXPRESS:
// Definição crua: Framework de servidor?
// Express facilita a nossa vida separando essas duas coisas: primeiro você inicializa o app (que por baixo dos panos usa o createServer), e depois você define as rotas de forma limpa.

// Com o módulo nativo http, o desenvolvedor precisa "reinventar a roda" para coisas básicas, escrevendo blocos repetitivos de código como:
// 1. Verificar manualmente qual é a URL (if (req.url === '/...')).
// 2. Verificar manualmente qual é o verbo HTTP (if (req.method === 'GET')).
// 3. Fazer o parsing manual do corpo da requisição (body), acumulando pedaços de dados (chunks) de um stream.
// O Express abstrai toda essa complexidade mecânica e oferece um sistema de rotas declarativo e elegante. O Express não inventa nada que o Node.js puro não consiga fazer, mas ele organiza, padroniza e reduz drasticamente a quantidade de código repetitivo necessária para construir uma aplicação web, permitindo que você foque na regra de negócio da sua API.

// Muito provavelmente, esse é o arquivo onde configuram-se os ENDPOINTS/rotas do servidor e, o servidor em si fica em um arquivo separado, onde os endpoints daqui são configurados e exportados para lá.



// .send('Curso de Node.js'):
// O que faz? É o método responsável por enviar o corpo da resposta (body) para o cliente e encerrar o ciclo de requisição.
// Comportamento inteligente: O .send() é bastante flexível no Express. Ele detecta automaticamente o tipo do dado que você passou (uma string, um objeto JSON, um array ou um Buffer) e define os cabeçalhos HTTP corretos (Content-Type) no navegador. No seu caso, como é uma string, ele envia o texto puro.
// *** APARENTEMENTE, SEND É USADO PARA DADOS MAIS SIMPLES




// **************** .JSON():

// No ecossistema Node.js (especialmente ao trabalhar com frameworks como o Express ou com a Fetch API nativa), o método .json() pode aparecer em três contextos diferentes relacionados ao protocolo HTTP.

// 1. No Express.js: res.json() (Enviando uma resposta)
// Se você viu .json() associado ao objeto res (de response), ele é usado para enviar uma resposta estruturada em formato JSON para o cliente (como um navegador ou aplicativo frontend).
// O que ele faz:
// 1. Pega um objeto ou array JavaScript.
// 2. Converte esse dado automaticamente para uma string JSON.
// 3. Define o cabeçalho HTTP correto (Content-Type: application/json).
// 4. Envia a resposta e encerra a conexão.

// 2. No Express.js: express.json() (Lendo dados recebidos - Middleware)
// Se você viu .json() logo no início de uma aplicação Express, ele costuma ser usado como um middleware para processar requisições que chegam com dados (geralmente em métodos POST, PUT ou PATCH).
// O que ele faz:
// Quando um cliente envia dados JSON no corpo (body) da requisição HTTP, o Node.js por padrão os recebe apenas como pedaços de texto bruto (stream). O express.json() intercepta essa requisição, lê o texto JSON, converte-o em um objeto JavaScript e o disponibiliza em req.body.

// 3. Na Fetch API: response.json() (Consumindo uma API externa)
// Nas versões mais recentes do Node.js (a partir da v18, que inclui o fetch nativo), o .json() é usado quando o seu código faz uma requisição para uma API externa e precisa ler o que ela respondeu.
// O que ele faz:
// Uma requisição fetch retorna uma resposta que chega em forma de fluxo de dados (stream). O método .response.json() lê esse fluxo inteiro, converte o texto bruto em um objeto ou array JavaScript e retorna uma Promise.

// ** EM REUSMO: no contexto de envio, .json() converte um objeto javascript de nossa escolha para o formato JSON para ser trafegado via protocolo http e, no contexto de receber algum dado através de uma requisição http, .json() converte fluxo de dados stream para objetos javascript.




// ****** MIDDLEWARE EXPRESS.JSON():
// Resumo rápido para fixar:

// 1. Como chega na conexão? Como stream (req é um Readable stream em chunks).
// 2. O que é req.body sem middleware? undefined.
// 3. O que o express.json() faz? Consome o stream, interpreta como texto/JSON e entrega o objeto JS em req.body (e se você quiser o texto puro mesmo usando express.json(), existe a opção verify para capturar o raw buffer antes do parse).





// SOBRE A "EXECUÇÃO" DO SERVIDOR:

// 1. Na inicialização do servidor:
// Quando você sobe a aplicação (ex.: node server.js), o Node.js lê e executa o arquivo de rotas (ou routes/users.js, etc.) apenas uma vez (graças ao cache de módulos do Node.js).
// Nesse momento, chamadas como router.post('/usuarios', criarUsuario) registram na memória do Express: "se chegar um POST /usuarios, chame a função criarUsuario".

// 2. A cada requisição HTTP (várias vezes):
// Quando chega uma requisição, o Express percorre a pilha de middlewares e rotas registradas na memória e executa apenas a função callback ((req, res) => ... ou controller) correspondente àquele método e caminho — não o arquivo inteiro nem o cadastro das rotas novamente.
// **** Observação: qualquer código solto no topo do arquivo de rotas, fora das funções de rota/middleware, só roda na inicialização — por isso não faz sentido colocar lógica por requisição solta fora do handler.

// Resumo rápido:
// Arquivo de rotas / registro (router.post(...)): executa 1 vez quando a aplicação inicia.
// Função handler (callback) da rota ((req, res) => ...): executa a cada requisição que corresponde àquela rota.

// Express não "procura na memória pela requisição", e sim compara os dados da requisição que chegou (método HTTP como GET/POST e caminho como /usuarios) com as rotas e middlewares JÁ registrados na memória, executando os que correspondem ao fluxo.
// No Express, o método http.createServer é chamado, por baixo dos panos, quando app.listen() é chamado. O app.listen() sobe o servidor e chama http.createServer() uma única vez, ele cria o servidor HTTP uma vez e o coloca para escutar a porta configurada.



// Quando você registra app.use(express.json()) na inicialização do servidor, a função express.json() é criada uma vez no startup e adicionada à pilha global do Express, mas a função middleware em si é invocada a cada requisição que passa por aquele ponto da pilha.

// Com duas nuances bem práticas para você ter em mente:

// 1. Quando app.use(express.json()) vem antes das rotas:
// Ele é chamado em toda requisição que chega ao app (seja GET, POST, PUT, DELETE etc.). Se a requisição não tiver corpo (como um GET) ou o Content-Type não for application/json, ele simplesmente não faz o parse do corpo e chama next() para passar adiante.

// 2. Quando você aplica apenas em rotas específicas (ex.: app.post('/usuarios', express.json(), handler)):
// Ele só é executado nas requisições que correspondem àquela rota/método, não em todas as rotas da aplicação.

// Resumo do ciclo de vida do express.json()
// Na inicialização (app.use(express.json())): cria e registra o middleware na pilha (1 vez).

// Na requisição: executa o middleware para ler/parsear o stream (quando aplicável) e chamar next().





// PUT vs PATCH:

// PUT: substitui totalmente o recurso atual pelos novos dados que estão sendo recebidos na requisição. Caso não exista o recurso anterior, ele será criado. Apesar disso, não é o método indicado para a criação de novos recursos, para isso existe o método POST.
// PATCH: atualiza parcialmente um recurso já existente. Ao contrário do PUT que precisa receber um recurso completo para fazer a substituição completa, PATCH pode receber apenas os dados a serem modificados para atualizar apenas estes campos.