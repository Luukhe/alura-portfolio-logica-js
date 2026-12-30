import mongoose from "mongoose";


async function conectaDatabase() {
    // A string de conexão está sendo passada como VARIÁVEL DE AMBIENTE, para fins de privacidade
    // Detalhes sobre a variável de ambiente e arquivo .env estão abaixo
    mongoose.connect(process.env.DB_CONNECTION_STRING);

    // Mais detalhes sobre o objeto "connection" estão abaixo nas observações
    return mongoose.connection;
};

export default conectaDatabase;





// ** Para usarmos qualquer tipo de banco de dados, seja SQL ou NoSQL, é normal fazermos INSTALAÇÕES DOS DRIVERS DO BANCO DE DADOS, arquivos necessários etc. 

// * STRING DE CONEXÃO PARA O BANCO DE DADOS (NECESSÁRIO INSERIR O NOME DO BANCO DE DADOS NA STRING!!!!!!):
// 1. Substituir <db_password>: coloque a senha real do usuário lukhe
// 2. Adicionar o nome do banco (se quiser na URI): coloque logo após net/
// 3. EXEMPLO: mongodb+srv://lukhe:SUA_SENHA@cluster0.thexakg.mongodb.net/NOME_DO_BANCO
// ** NOTA: Na string de conexão do MongoDB Atlas (logo após .net/), você passa o nome do BANCO DE DADOS — nunca o nome da coleção (a coleção é referenciada na criação do MODEL para o banco de dados, lá é onde o nome da coleção é passado).

// Se não colocar nada após net/
// A conexão com o cluster cluster0.thexakg.mongodb.net continua funcionando.
// Se você não informar o nome do banco na URI nem no código, drivers e ODMs costumam usar um banco padrão (frequentemente test ou o padrão definido pela ferramenta/driver) ou exigir que você especifique o banco no código (dbName no Mongoose ou .db("nome_do_banco") no driver nativo).




// MONGODB VS MONGOOSE:
// COMO INSTALAR: npm install mongodb / npm install mongoose

// O Mongoose é uma biblioteca ODM (Object Data Modeling) para Node.js. Enquanto o MongoDB é o banco de dados (e o Atlas é onde você hospeda seu cluster), o Mongoose é a ferramenta que o seu código backend usa para conversar com esse banco de forma mais estruturada, com validação, tipagem/schemas (esquemas) e ganchos (hooks) de ciclo de vida. O MongoDB é schema-less (não impõe um formato rígido aos documentos no banco). O Mongoose traz uma estrutura opcional no nível da aplicação. O Mongoose NÃO SUBSTITUI o pacote MongoDB por baixo dos panos — o Mongoose DEPENDE dele e adiciona uma CAMADA EXTRA POR CIMA (Schemas, Models, validações, hooks, populate, etc.). O que o Mongoose adiciona sobre o driver oficial não é apenas "mais métodos e sintaxe mais amigável", mas principalmente uma camada de ODM (Object Document Mapper)

// * MongoDB (e Atlas): Banco de dados NoSQL orientado a documentos (e serviço em nuvem): Armazena, indexa, replica e consulta os dados no cluster. Instala a biblioteca/driver oficial com métodos diretos para operar bancos, coleções e documentos.
// MongoDB Node.js Driver: Biblioteca oficial de baixo nível do MongoDB para Node.js. Abre a conexão, gerencia o pool de conexões e envia comandos/queries diretamente ao banco.
// * Mongoose: Biblioteca ODM para Node.js construída sobre o driver oficial. Adiciona Schemas, validações, hooks, populate e uma API mais opinativa/ergonômica. Instala uma biblioteca ODM que usa o driver mongodb por baixo e oferece estrutura de Schemas e Models mais amigável para regras de aplicação. 

// OBS: Ambas as bibliotecas, por exemplo, possuem o método para conectar-se ao banco de dados (connect). Porém, cada biblioteca a utiliza de uma maneira diferente: No driver mongodb, você cria uma instância de MongoClient e chama client.connect() nela. No Mongoose, você chama mongoose.connect(...) diretamente no objeto mongoose. Por trás das câmeras, o mongoose.connect() usa o próprio driver mongodb para abrir a conexão com o servidor/cluster.

// ** DEFINIÇÃO CURTA E DIRETA SOBRE MONGOOSE: Mongoose é uma biblioteca ODM para Node.js que adiciona modelagem e validação sobre o driver oficial do MongoDB.

// ** ANALOGIA MONGODB E MONGOOSE: A analogia entre MongoDB e Mongoose pode ser feita, por exemplo, da mesma forma que HTTP e EXPRESS, por exemplo, onde o módulo HTTP nativo e o driver oficial MongoDB são camadas de baixo nível e Express e Mongoose são abstrações/produtividade.



// *** Fora a camada de ODM (Object Document Mapper), o driver do MongoDB faz quase tudo?
// Sim. Tudo o que o Mongoose envia ao MongoDB acaba passando pelo protocolo nativo do banco via driver mongodb: inserir, consultar, atualizar, deletar, agregar (aggregate), criar índices, usar transações etc.
// A diferença é que o driver faz isso com menos "açúcar sintático" e SEM MODELAGEM OPINATIVA. O que o Mongoose entrega a mais fica concentrado na camada de aplicação:
// Definição de Schema, tipos e valores padrão.
// Validação antes de enviar ao banco e hooks (pre/post).
// Atalhos convenientes (como findById, populate e query helpers).
// Se você montar sua própria validação e estrutura de dados sobre o driver nativo, você alcança o mesmo resultado — só escreve mais código repetitivo.



// Cluster vs. Banco de Dados vs. Coleção:

// 1. Cluster: A infraestrutura/instância em nuvem que roda o motor do MongoDB.
// 2. Database (Banco de dados): Um espaço lógico dentro do cluster que agrupa coleções (ex.: loja_db).
// 3. Collection (Coleção): Um conjunto de documentos JSON/BSON dentro de um banco de dados (ex.: clientes, pedidos), análogo a uma tabela em bancos relacionais.








// * MONGOOSE.CONNECTION:
// O mongoose.connection é o objeto que representa a conexão ativa (ou em andamento) padrão do Mongoose com o MongoDB. Ele não é obrigatório para fazer consultas ou salvar dados, mas é muito útil para monitorar eventos, lidar com erros após a conexão inicial e encerrar a conexão com segurança. Quando você chama mongoose.connect(uri), o Mongoose cria uma conexão padrão e expõe esse objeto (mongoose.connection, que é uma instância de Connection herdada de EventEmitter).

// Com ele, você pode:
// 1. Escutar eventos do ciclo de vida da conexão: como connected, error, disconnected e reconnected.
// 2. Tratar falhas que acontecem depois de conectar: mongoose.connect() lida bem com falhas na tentativa inicial, mas se a rede cair ou o banco reiniciar depois que a aplicação já subiu, o evento error / disconnected em mongoose.connection ajuda a observar ou reagir a isso.
// 3. Fechar a conexão de forma limpa: por exemplo, ao encerrar o servidor (SIGINT/SIGTERM) ou em scripts/testes, usando await mongoose.connection.close().
// 4. Acessar detalhes da conexão: como o nome do banco (mongoose.connection.name), estado (mongoose.connection.readyState) ou a instância nativa do driver (mongoose.connection.db).
// Não é obrigatório no dia a dia básico. Você só precisa interagir diretamente com mongoose.connection (ou mongoose.createConnection(...)) quando quiser Observar ou reagir a eventos (error, disconnected, open, etc.), fechar explicitamente a conexão (mongoose.connection.close()), trabalhar com múltiplos bancos ou múltiplas conexões isoladas (nesse caso, costuma-se usar mongoose.createConnection(...) para cada conexão separada).



// * MÉTODOS .ON() E .ONCE() DE MONGOOSE.CONNECTION:
// É por meio de métodos listeners — como .on() — que você consegue "assinar" e reagir aos eventos emitidos por mongoose.connection. Sim, .on() é um MÉTODO DE EVENTO (especificamente do EventEmitter do Node.js, que a classe Connection do Mongoose herda).

// No Node.js, objetos que emitem sinais quando algo acontece são baseados no padrão de eventos (EventEmitter):
// 1. Alguém emite um evento: o mongoose.connection dispara internamente um evento como 'connected', 'error' ou 'disconnected' quando o estado da conexão muda.
// 2. Você registra um listener: com .on('nomeDoEvento', callback), você diz: "toda vez que esse evento acontecer, execute esta função".

// .on(evento, callback): Escuta o evento toda vez que ele ocorrer. EXEMPLO:
// mongoose.connection.on('disconnected', () => {
//   console.log('Conexão perdida com o MongoDB.');
// }); Roda toda vez que desconectar

// .once(evento, callback): Escuta o evento apenas uma única vez e depois remove o listener. EXEMPLO:
// mongoose.connection.once('open', () => {
//   console.log('Primeira abertura da conexão concluída.');
// }); Roda apenas na primeira vez que abrir

// EVENTO: Deverá ser passada em formato de STRING, indicando o TIPO DE EVENTO que o método deverá "monitorar". Principais eventos de conexão:
// 1. 'connecting':	Quando o Mongoose inicia a tentativa de conexão com o MongoDB.
// 2. 'connected': Quando a conexão com o MongoDB é estabelecida com sucesso.
// 3. 'open': Emitido logo após 'connected', depois que o callback interno de abertura é executado nos models da conexão.
// 4. 'error': Quando ocorre um erro na conexão (ex.: falha na conexão inicial, erro de parse ou payload maior que 16 MB).
// 5. 'disconnected': Quando a conexão com o servidor MongoDB é perdida (queda de rede, servidor desligado ou fechamento da conexão).
// 6. 'reconnected': Quando o Mongoose perde a conexão após já ter conectado e consegue reconectar automaticamente.
// 7. 'disconnecting': Quando a aplicação chama connection.close() para encerrar a conexão.
// 8. 'close': Emitido após connection.close() concluir o fechamento da conexão com sucesso.

// *** No dia a dia de APIs, usar .on('error', ...) e .on('disconnected', ...) já cobre a maior parte do monitoramento de conexão.





// ** *BIBLIOTECA DOTENV E ARQUIVO .ENV:

// Para utilizarmos o arquivo .env, é necessário instalar a BIBLIOTECA DOTENV (npm install dotenv). A biblioteca (e, NO arquivo .env) nos permite criar VARIÁVEIS DE AMBIENTE, que servem para "separar" informações que são sensíveis, como por exemplo, a própria string de conexão que contém o login e a senha do acesso ao banco de dados, que não deve ser compartilhada e que não deve subir para o GitHub. Ou seja, adicionamos a informação DENTRO do arquivo .env e depois IMPORTAMOS a biblioteca.
// *** A IMPORTAÇÃO DA BIBLIOTECA DEVE SER FEITA NA "PARTE MAIS EXTERNA" DO CÓDIGO/PROJETO. Que, no caso daqui, há de ser importada em "server-express", pois no caso é ele que é "executado" (que, inclusive, é ele que está configurado para rodar no nodemon).
// *** ESTANDO NO ARQUIVO MAIS EXTERNO, PARA INICIAR O DOTENV USA-SE: import "dotenv/config"
// *** A IMPORTAÇÃO DEVE SER FEITA ANTES DE QUALQUER OUTRA IMPORTAÇÃO (DEVE, PARA GARANTIR, FICAR NA FRENTE DE TODAS AS OUTRAS)
// *** .ENV DEVE SER CRIADO NA RAIZ DO PROJETO (na "pasta" principal)
// *** .ENV DEVE SER INSERIDO NO GITIGNORE
// *** INFORMAÇÕES NO .ENV NÃO PRECISAM SER PASSADAS EM FORMATO DE STRING, passa-se apenas uma atribuição, exemplo: VARIAVEL=informacao
// *** O PADRÃO DAS VARIÁVEIS DE AMBIENTE É SEREM DECLARADAS EM MAIÚSCULAS
// *** .ENV É ONDE AS INFORMAÇÕES SENSÍVEIS DO PROJETO SÃO DECLARADAS
// *** PARA ACESSARMOS AS VARIÁVEIS DE AMBIENTE CRIADAS EM .ENV, USA-SE: process.env.VARIAVEL (NOTA: Muito provavelmente a variável não aparecerá no autocomplete, no entanto, funcionará normalmente tendo escrito o nome certo).

// Imagine que queremos utilizar/atribuir uma informação sensível em uma parte de um arquivo que DEVE ser compartilhado no GitHub, que não pode ser ignorado no gitignore: com .env, a informação será passada apenas através de uma variável que irá MASCARAR o valor sensível, sem ser exposta. Logo, é assim que se passam informações sensíveis a um código/projeto que posteriormente poderá ser visto por outras pessoas. Sendo assim, com .env (que contém os valores originais sensíveis) sendo adicionado ao gitignore, os valores sensíveis ficam protegidos lá dentro e apenas as variáveis (agindo como máscaras) sobem pro GitHub.