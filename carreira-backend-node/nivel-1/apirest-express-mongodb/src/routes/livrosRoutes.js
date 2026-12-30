import express from 'express';
import LivroController from '../controllers/livroController.js';

const routes = express.Router();

// NUANCES DO PRÓPRIO EXPRESS: Express trabalha com precedência de rota, ou seja, as rotas são chamadas em sequência. Isso significa que as rotas devem ser adicionadas em ORDEM DE COMPLEXIDADE (da maior pra menor). O Express iria considerar os query parameters escrito em tudo que vem depois de "/livros/ " e iria bugar. Logo, buscas com query devem ficar primeiro. Isso é uma questão específica do próprio Express.
routes.get('/livros', LivroController.listarLivros);
routes.get('/livros/busca', LivroController.listaLivroPorEditora);
routes.get('/livros/:id', LivroController.listaLivroPorId);
routes.post('/livros', LivroController.criarLivro);
routes.put('/livros/:id', LivroController.atualizaLivro);
routes.delete('/livros/:id', LivroController.deletaLivro);



export default routes;



// PESQUISAR: NORMALMENTE FUNÇÕES CALLBACK, QUANDO NÃO SÃO ARROW FUNCTION E/OU FUNÇÕES ANÔNIMAS (OU SEJA, FUNÇÕES PRONTAS), SÃO NORMALMENTE PASSADAS SEM PARÊNTESIS (PASSA-SE APENAS A INSTRUÇÃO DA FUNÇÃO CALLBACK PARA A FUNÇÃO PRINCIPAL), PARA QUE NÃO SEJA EXECUTADA NA HORA? E DEIXAR PARA A FUNÇÃO PRINCIPAL DECIDIR QUANDO EXECUTAR?



// Router serve para MODULARIZARMOS as rotas. Cria-se um arquivo Routes para CADA recurso (livros, usuarios, produtos etc), o que favorece muito a manutenção e organização das rotas.



// O express.Router() cria um objeto de roteamento modular e independente no Express. Em vez de jogar todas as rotas (app.get, app.post, etc.) dentro do arquivo principal (server.js ou app.js), você agrupa rotas relacionadas (como usuários, tarefas ou produtos) em arquivos separados e depois os "pluga" na aplicação principal.

// Na arquitetura típica de APIs/aplicações com Mongoose, o express.Router() ajuda a separar responsabilidades:
// 1. Organização por domínio: Cada entidade do MongoDB (por exemplo, Task ou User) costuma ter seu próprio Model (Mongoose), seu Controller (regras de negócio/queries) e suas Routes (express.Router()).

// 2. Prefixos de URL limpos: Você define caminhos relativos dentro do router (ex.: router.get("/") ou router.post("/")) e decide o prefixo global na hora de montar no app (ex.: /api/users).

// 3. Middlewares locais: Você pode aplicar middlewares (autenticação, validação, logs) apenas às rotas daquele router, sem afetar o restante da API.

// Um detalhe útil no Express: um mesmo router pode até ser montado em mais de um prefixo (por exemplo, app.use("/v1/items", itemRouter) e app.use("/v2/items", itemRouter)), algo que rotas soltas no app não fazem de forma tão direta.

// O router em si também é uma função middleware executável pelo Express (typeof router === "function" na API do Express). Quando você faz app.use("/api/tasks", taskRoutes), o app não "copia" as rotas para dentro dele — ele registra uma referência a esse router na pilha de camadas do app.
// router é a instância resultante: ao mesmo tempo um objeto (com métodos como .get(), .post(), .use() e sua pilha interna de rotas/middlewares) e uma função middleware executável pelo Express.
// app.use("/recurso", router) adiciona uma camada na pilha do app apontando por referência para esse router (não faz uma cópia das rotas).

// Duas consequências práticas desse modelo:
// 1. Você pode encadear routers (sub-routers): Como o router se comporta como um middleware, um router pode plugar outro (router.use("/:id/comments", commentRouter)), não apenas o app.

// 2. **** A ordem de app.use() continua mandando: Se você plugar taskRoutes antes de um middleware global de autenticação ou de express.json(), o que vier antes roda primeiro no fluxo da requisição.




// express.Router() vs app: 
// O app representa a aplicação Express inteira (configurações globais, conexão com o banco, middlewares gerais). O router é uma "mini-aplicação" focada apenas em rotas e middlewares de rota.

// Controllers: Conforme o projeto cresce, costuma-se mover as funções async (req, res) => ... (com as chamadas do Mongoose) para um arquivo de controller e deixar o express.Router() apenas mapeando verbo HTTP, caminho e função.





// Para nossa livraria, escolhemos como base um dos modelos clássicos de arquitetura para APIs REST, que é o MVC ou Model-View-Controller. Neste curso, utilizaremos uma forma mais simplificada do MVC e não abordaremos o view, que é a camada de visualização dos dados. Para além do MVC, os conceitos de model e controller são amplamente usados em programação web, assim como a implementação e utilização de cada uma destas camadas.

// Fluxo da API REST usando o modelo MVC, desde a requisição HTTP até a consulta (query) feita ao banco de dados:
// Requisição para /livros (rota /livros) ---> Chama o controller repassando os dados da requisição (controller Livro) ---> Processa a requisição e chama o modelo (model Livro) ---> Conecta com o banco de dados e processa a query