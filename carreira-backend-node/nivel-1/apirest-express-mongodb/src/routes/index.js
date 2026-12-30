import express from "express";
import livros from "./livrosRoutes.js"
import autores from "./autoresRoutes.js"

const routes = (app) => {
    app.route("/").get((req, res) => res.status(200).send('Curso de Node.js API'));
    app.use(express.json(), livros, autores);
};


export default routes;





// Esse arquivo será literalmente o PONTO DE ENTRADA DAS ROTAS e é esse o ponto de entrada que o resto da aplicação irá acessar. Assim, o express consegue gerenciar tudo de uma vez. Pode ser chamado de padrão barrel (barril).

// A função irá AGRUPAR todas as rotas recebidas e criará middlewares


// * O objetivo dessa função routes(app) é funcionar como um ponto central de registro de rotas e middlewares da sua aplicação Express. Em vez de poluir o arquivo principal do servidor (como app.js ou server.js) com vários app.use(...) e app.get(...), você passa a instância app para essa função, e ela organiza tudo o que entra na API. Na prática, o arquivo principal (server.js / app.js) fica focado em infraestrutura (subir o servidor, conectar ao MongoDB com Mongoose, lidar com erros globais), enquanto routes(app) concentra a fachada de entrada HTTP





// * Quando você faz app.use(express.json(), livros) sem passar um caminho como primeiro argumento, o Express monta livros na raiz (/). Logo, se livrosRoutes.js tiver router.get("/livros", ...), a URL final será /livros. Também existe o outro método, que consiste em passar o caminho de um recurso como primeiro parâmetro de app.use() e, quando é dessa forma, o mesmo costuma ser declarado no arquivo principal do servidor (app.js, por exemplo), exemplo: app.use("/livros", livrosRoutes), que seria declarado em app.js. 
// OU SEJA: da forma utilizada aqui, a responsabilidade de passar o caminho do recurso fica no arquivo de rotas (livrosRoutes.js). Já utilizado o outro padrão, a responsabilidade fica no app.use(), no arquivo principal.




// *** PASSANDO MAIS DE UMA ROTA:
// * Basta importar o novo roteador e passar os roteadores JUNTOS no mesmo app.use() (ou em app.use() separados sem o express.json() duplicado)
// Exemplo: app.use(express.json(), livros, usuarios, pedidos, outraRotaExemplo);

// * Por que evitar repetir express.json():
// Redundância: app.use(express.json()) já registra o parser de JSON globalmente para TODAS AS REQUISIÇÕES SEGUINTES. Repeti-lo em app.use(express.json(), usuarios) não quebra a API, mas é ruído desnecessário. Não é necessário repetir o parser para cada novo recurso.
// Exceções pontuais: só faria sentido configurar algo diferente se um recurso específico precisasse de outro formato (por exemplo, upload de arquivos ou text/plain), ou se você quisesse restringir o parser a um prefixo específico em vez da API inteira.

// * Alternativa equivalente:
// app.use(express.json());
// app.use(livros);
// app.use(usuarios);
// Ela mantém o mesmo comportamento, mas deixa explícito que express.json() é um middleware global e cada roteador é um módulo separado.




// * ROTA RAIZ "/" VS DEMAIS ROTAS:

// O porquê da configuração da rota raiz ser passado a função ao invés de ser como as outras rotas e ter um arquivo próprio de rota é uma questão de proporcionalidade (evitar boilerplate desnecessário), somada ao fato de que / não representa um recurso de domínio do banco de dados.
// 1. Simplicidade: criar um arquivo raizRoutes.js (e talvez um controller) só para devolver uma string em GET / adiciona arquivos e indireção sem ganho real.
// 2. Papel diferente dos recursos: livros, autores e usuarios têm CRUD, regras de negócio e models do Mongoose; a raiz funciona como "cartão de visitas" ou teste rápido de que a API responde.

// A parte sobre a rota raiz não precisar de schema, model ou controller está certíssima, mas vale ajustar o "conteúdo raso": uma rota sem banco não é necessariamente inútil ou "fraca", ela só tem outra função no sistema.
// 1. Rotas de recurso (/livros, /usuarios): representam entidades persistidas. Exigem schema, model e controller porque leem, validam e alteram documentos no MongoDB.

// 2. Rota raiz (/) ou de infraestrutura (/health): não é uma entidade de domínio, então não há model de banco. Em curso ela fica como uma mensagem fixa; em produção, costuma devolver algo operacional (nome do serviço, versão, status da conexão com o banco ou um 204/JSON curto de health check).



// * DIFERENÇA ENTRE APP.ROUTE("/").GET((REQ, RES)) E APP.GET("/", (REQ, RES)):
// Na prática, para uma única rota GET /, não há diferença de comportamento — app.route("/").get(...) e app.get("/", ...) fazem exatamente a mesma coisa. A escolha aqui é quase sempre de estilo/preferência do autor ou de preparação para ENCADEAR OUTROS MÉTODOS HTTP NO MESMO CAMINHO.
// Encadeamento no mesmo caminho: app.route() retorna uma instância de Route, permitindo pendurar vários verbos HTTP, impedindo assim uma repetição da string "/" em cada verbo HTTP diferente.
// EXEMPLO:
// app.route("/")
//   .get((req, res) => res.status(200).send("Curso de Node.js API"))
//   .post((req, res) => res.status(201).send("Criado"));

// Quando app.get("/", ...) costuma ser preferido:
// Quando a rota só tem um método (GET) e não há intenção de encadear POST/PUT/DELETE ali, app.get("/", ...) é mais direto e enxuto.