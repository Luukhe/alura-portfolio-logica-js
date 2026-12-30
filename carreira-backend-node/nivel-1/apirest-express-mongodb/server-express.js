// ***LEMBRETE: Como resolvi criar dois arquivos de servidor diferentes a fim de manter uma melhor organização de código (pois esse arquivo usa Express e o outro o módulo HTTP), comparação dos códigos com express e http e anotações (comentários), é necessário alterar, no package.json, qual arquivo o nodemon irá executar (caso queira fazer testes com o outro arquivo).

import "dotenv/config" // -> PRECISA FICAR SEMPRE EM PRIMEIRO LUGAR
import app from "./src/app.js";

const PORT = 3000;

app.listen(PORT, () => {
    console.log('Servidor escutando...')
});

// * Olhar para o comando node server-express.js dá a impressão de que a leitura começa direto no app.listen(). Mas, com ESM (import), a ordem de execução não segue a linha do arquivo de entrada antes dos imports: o motor avalia as dependências importadas antes de executar o corpo do server-express.js.
// Na prática, a lógica continua igual ao que vimos antes: app.listen() ainda é o último passo da montagem síncrona, só que o src/app.js roda no meio do caminho.

// * Fluxo real quando você roda server-express.js (npm run dev, no meu caso):
// 1. Resolução e avaliação de import "dotenv/config": carrega as variáveis de ambiente do .env para process.env antes de o restante do código rodar.

// 2. Resolução e avaliação de import app from "./src/app.js": o Node entra em src/app.js e executa todo o código síncrono de lá de cima para baixo:
//  - cria const app = express();
//  - registra middlewares (express.json(), etc.);
//  - registra rotas (ex.: routes(app) / livrosRoutes);
//  - dispara o que estiver no nível superior de src/app.js (por exemplo, abrir conexão com o banco/Mongoose, se não estiver encapsulada em função).

// 3. Retorno ao server-express.js: o app já configurado chega aqui.

// 4. Definição de const PORT = 3000.

// 5. Chamada síncrona de app.listen(PORT, callback): cria o http.Server, liga o app ao evento request e pede ao SO para abrir a porta 3000.

// 6. Callback do listen (assíncrono): Servidor escutando... só roda quando o SO confirma que a porta está pronta.

// 7. Handlers de rota (assíncronos): só rodam quando chegar uma requisição HTTP.




// * Detalhe importante sobre import vs require
// Em ES Modules (import), as declarações import são hoisted (elevadas/avaliadas antes do corpo do módulo). Mesmo que o src/app.js use process.env.MONGO_URI no topo, o import "dotenv/config" garante que o .env já tenha sido carregado antes de src/app.js terminar de ser avaliado.




// * Por que esse recorte em dois arquivos é tão comum?
// src/app.js: concentra a montagem da aplicação (middlewares, rotas, tratamento de erro) — fácil de reutilizar ou testar sem precisar abrir porta de rede.
// server-express.js: concentra o bootstrap de infraestrutura (variáveis de ambiente, porta, app.listen(), e às vezes graceful shutdown).