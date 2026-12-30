import express from 'express';
import conectaDatabase from './config/dbConnect.js';
import livro from './models/Livro.js';

// ******* NOTA: Muitas observações sobre muitas coisas foram deletadas desse arquivo pois as mesmas existem no arquivo "appArray", para melhor legibilidade. O arquivo "appArray" utiliza um array para simular um banco de dados. Esse arquivo aqui é um outro arquivo exemplo que utiliza um banco de dados real e, posteriormente, será modularizado para pasta/arquivos de CONTROLLERS e ROUTES, porém, MANTIDO para servir de exemplo e preservar anotações. Esse arquivo se mantém de exemplo de como funciona "grosseiramente" uma API e definições de rotas pois, quando na verdade, o certo é utilizar funções/métodos/class CONTROLLERS para realizar a interface com o banco de dados (manejar requisições e respostas, o que fazer com os dados do banco) e express.Router() em uma pasta própria (routes) para a configuração de rotas para cada recurso (arquivo de rotas para users, outro para produtos, outro para pedidos).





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
});


// **** Deve-se declarar a instância DEPOIS dos métodos de evento do Mongoose.
const app = express();

// Middleware de parse (NOTA: Deve ser colocado antes de qualquer rota)
app.use(express.json());



app.get('/', (req, res) => {
    res.status(200).send('Curso de Node.js')
});

// ASYNC/AWAIT REQUISIÇÕES:
// **** LEMBRAR: Model se comunica com o banco de dados, ou seja, faz uma requisição que retorna uma PROMISE. Logo, sempre lembrar de usar ASYNC/AWAIT.
// Sintaxe de async também pode ser utilizada nas funções callbacks. Lembrar que await sempre vai ATRÁS da PROMISE. 
app.get('/livros', async (req, res) => {
    // Agora com o MODEL pronto (com o nome da coleção e o schema "embutidos", quando criado) é ele quem fará a interface de interação com o banco, que fornecerá MÉTODOS para a interação com o banco de dados. Dá pra dizer que o model será o resultado do schema (esqueleto do model), coleção (referenciada) e os métodos para comunicação. O Model é o objeto compilado a partir do Schema que realmente conversa com a coleção no MongoDB (na database). Tudo, então, é feito através do model (para se comunicar com o banco).
    // MÉTODO FIND E OBJETO VAZIO: O método find é um método, dentre muitos outros, do MONGOOSE/MODEL. Passar um OBJETO VAZIO como parâmetro de find faz com que ele busque TODOS os documentos (objetos) da coleção, pois não foi passado nenhuma especificação.
    const listaLivros = await livro.find({});
    res.status(200).json(listaLivros);
});

// LEMBRETE: Para acessar a rota, a url deve ser: /livros/1 (onde 1 seria o ID), e não "?id=1"
// NOTA: Qualquer termo poderia ser passado ao parâmetro
app.get('/livros/:id', (req, res) => {
    
    res.status(200).json(livro);
});

app.post('/livros', async (req, res) => {
    // console.log(req.body);
    // livros.push(req.body);
    // res.status(201).send('Objeto criado com sucesso!');
    const novoLivro = await livro.create(req.body);
    res.status(200).json({ message: 'Objeto criado com sucesso.', livro: novoLivro });
});

app.put('/livros/:id', (req, res) => {
    // código usava array, os acima (get e post) usam DB, só pra deixar claro
    const livro = buscaLivro(req.params.id);
    livro.titulo = req.body.titulo;
    res.status(200).json(livros);
});

app.delete('/livros/:id', (req, res) => {
    // código usava array, os acima (get e post) usam DB, só pra deixar claro
    const index = livros.findIndex(livro => livro.id === parseInt(req.params.id));
    livros.splice(index, 1);
    res.status(200).json(livros);
});


export default app;