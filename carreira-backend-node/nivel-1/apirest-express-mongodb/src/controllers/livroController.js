import livro from '../models/Livro.js';
import { autor } from '../models/Autor.js';

// LEMBRAR: O controller sempre usa o MODEL.


// Lembrando: STATIC é usado para que possa-se acessar o método DIRETAMENTE da classe sem ter que precisar criar uma nova instância da classe para usar o método.
// req e res devem ser passados como parâmetro à função, pois agora são os CONTROLLERS que MANEJAM AS REQUISIÇÕES E AS RESPOSTAS e (provavelmente) serão recebidos pela função quando ela for declarada no lugar da função callback, na configuração da rota, onde por sinal é declarada SEM PARÊNTESIS (quando apenas passamos a instrução da função para que seja posteriormente executada pela função da rota)

// Em funções normais do Express, res.json(...) não depende de return para enviar a resposta ao cliente — quem envia a resposta é o próprio método res.json() (que finaliza o ciclo HTTP daquela requisição). O Express não lê o valor de retorno do seu handler para mandar ao cliente (a menos que você esteja usando alguma abstração/framework ou wrapper de erros que capture promessas, onde return ajuda a encadear a Promise). No Express padrão, a resposta HTTP é construída e enviada pelos métodos de res (res.send, res.json, res.status, etc.). Muitas pessoas escrevem return res.status(200).json(...) por padrão de estilo (para deixar explícito que aquela linha encerra o fluxo da função), mas na última linha o return é opcional.

// Quando o return faz diferença de verdade?
// O return serve para interromper a execução da função imediatamente e evitar que o código continue rodando abaixo.
// Exemplo:
// const livroEncontrado = await livro.findById(req.params.id);
//   if (!livroEncontrado) {
//     return res.status(404).json({ message: 'Livro não encontrado' });
//   }
//   // Sem o `return` acima, essa linha também rodaria!
//   res.status(200).json(livroEncontrado);



// CLASS VS FUNÇÕES SOLTAS:
// *** IMPORTANTE: A escolha de usar uma CLASS com métodos estáticos em vez de FUNÇÕES SOLTAS é principalmente ORGANIZACIONAL - não existe uma exigência técnica do Express ou do Mongoose que obrigue a usar class.
// Com a utilização de CLASSES, levando em consideração que um controller pode ter VÁRIOS métodos, fica muito mais fácil organizar e exportar todos os métodos (que no caso serão estáticos) que um controller em específico pode ter, pois além de os métodos de um controller específico virem sempre do "mesmo lugar" (da classe, no caso), o que torna mais fácil a legibilidade sobre qual controller está sendo usado, na hora da exportação exportamos APENAS a classe ao invés de várias funções soltas. LOGO, pode-se dizer que a classe servirá para "COMPACTAR" os métodos que um controller poderá utilizar, ao invés de serem um montes de funções soltas criadas. Outro ponto, como referenciado acima, é que com métodos estáticos não é necessário criar uma instância da classe para poder utilizar seus métodos e, assim, pode-se utilizar os métodos direto da classe.



class LivroController {

    //GETS
    static async listarLivros(req, res) {    
        try {
            // MÉTODO FIND E OBJETO VAZIO: O método find é um método, dentre muitos outros, do MONGOOSE/MODEL. Passar um OBJETO VAZIO como parâmetro de find faz com que ele busque TODOS os documentos (objetos) da coleção, pois não foi passado nenhuma especificação. 
            const listaLivros = await livro.find({})
            res.status(200).json(listaLivros);            
        } catch (erro) {
            res.status(500).json({ message: `${erro.message}: Falha na requisição.` });
        };
    };

    static async listaLivroPorId(req, res) {
        // Encontrando livro por ID através do ID digitado pelo cliente na requisição
        try {
            const livroPorId = await livro.findById(req.params.id);
            res.status(200).json(livroPorId);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message}: Falha na requisição.` });
        };
    };

    // GET POR QUERY PARAMETER (query parâmeter é o que usa "?")
    static async listaLivroPorEditora(req, res) {
        try {
            // req.query receberá um OBJETO que guardará o conjunto de chave e valor dos PARÂMETROS QUERY digitados, podendo, obviamente, conter mais de um já que é normal uma busca conter mais de um parâmetro, separados por "&" (exemplo: livros/busca?editora=Exemplo&titulo=Nomedotitulo)
            console.log(req.query);
            const editora = req.query.editora;
            // O parâmetro do método find PRECISA SER UM OBJETO. Senão, recebemos o erro: "Parameter \"filter\" to find() must be an object"
            // Provavelmente, o método pede que o parâmetro seja um objeto por existir a possibilidade de ter mais de 1 parâmetro query de busca
            // E/ou porque a busca precisa ser feita em cima de CHAVE E VALOR (existentes no documento, obviamente), e não só valor.
            // Basicamente, faz uma comparação de chave e valor do objeto passado como parâmetro com a propriedade/valor existente em um documento. Em uma busca simples, o Mongoose/MongoDB pega cada par chave: valor do objeto que você passou e verifica se o documento tem aquela propriedade com aquele mesmo valor.
            // **** BOA SACADA COM SPREAD OPERATOR: Como "req.query" é um OBJETO com propriedades de chave/valor que foram digitadas como query parameters, utilizar o SPREAD OPERATOR de "req.query" COMO PARÂMETRO DE FIND é uma boa ideia, pois o spread irá espalhar todas as propriedades e seus valores, captando assim TUDO DE UMA VEZ e QUALQUER PROPRIEDADE DE CHAVE/VALOR que for recebido como query parameter, seja apenas um ou vários parâmetros (evitando também, como foi utilizado no exemplo, que usemos nomes de chave de propriedade HARD CODED).
            // OU, PENSANDO MELHOR, SIMPLESMENTE PASSAR "REQ.QUERY" TAMBÉM JÁ FUNCIONA...
            const livroAchado = await livro.find({editora: editora});
            res.status(200).json(livroAchado);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message}: Falha na requisição.` });
        }
    };

    // POST
    static async criarLivro(req, res) {
        // MÉTODO QUE CRIA UM LIVRO DIRETAMENTE NA COLEÇÃO DE LIVROS, SEM REFERENCIAR OUTRA COLEÇÃO/SCHEMA
        // try {
        //     // Create é o método do mongoose justamente para criar um documento/registro no banco de dados
        //     // Isso fará tanto a criação de um documento na database quanto também retornará o objeto/documento criado à variável
        //     const novoLivro = await livro.create(req.body);
        //     res.status(200).json({ message: 'Objeto criado com sucesso.', livro: novoLivro });
        // } catch (erro) {
        //     res.status(500).json({ message: `${erro.message}, Falha ao cadastrar livro.` });
        // };

        // CRIANDO UM DOCUMENTO QUE "UNE" COLEÇÕES: LÓGICA QUE "ASSIMILA" UM SCHEMA A OUTRO, QUE FAZ PARA JUNTAR ENTIDADES
        // ******** PARTINDO DO PRINCÍPIO QUE JÁ EXISTE UMA COLEÇÃO DE AUTORES E QUE JÁ EXISTEM AUTORES NO BANCO, NA COLEÇÃO AUTORES
        // **** SE NO BANCO DE DADOS NÃO HOUVER UMA COLEÇÃO EXISTENTE COM O NOME DADO NA CRIAÇÃO DO MODEL E ESSE MODEL FOR CHAMADO, A COLEÇÃO SERÁ CRIADA NO MOMENTO EM QUE UM POST É FEITO PARA A ROTA! EXEMPLO: O model "Autores" foi criado mas ainda não existia uma coleção explicitamente criada no banco de dados. Porém, logo quando foi feito um post à rota (mesmo que o schema de autores esteja "atrelado" ao de livros), uma coleção "autores" foi criada *PARALELAMENTE* no banco de dados (inclusive indicando que sim, o primeiro parâmetro na criação do model, que pede um nome, é sim o nome referente à coleção).

        // **** PARA CRIAR UM LIVRO COM UM AUTOR: BASICAMENTE, É NECESSÁRIO PEGAR UM AUTOR DA COLEÇÃO DE AUTORES E INSERIR ESSE AUTOR DENTRO DO LIVRO QUE ESTÁ SENDO CRIADO. DESSA FORMA, DIFERENTES COLEÇÕES SE RELACIONAM (FORA A REFERÊNCIA DO SCHEMA DE UMA NA OUTRA)
        // NOTA: Deve ser levado em consideração de que será inserido ***NA CRIAÇÃO DE UM NOVO LIVRO***, e não pegando um livro já existente no banco (e, claro, de que JÁ EXISTA um autor criado na coleção de autores).

        // NOTA: COM ESE CÓDIGO ABAIXO, A CRIAÇÃO DE LIVRO SÓ FUNCIONA TENDO UM AUTOR TAMBÉM
        // PASSO A PASSO (Com o SCHEMA de autores já passado em uma propriedade "autor" no schema de livros):
        
        // 1. Para criar um livro COM um autor existente, INSERIR um autor da COLEÇÃO de autores, será necessário, no corpo da requisição, passar uma propriedade "autor" (criada no schema de livro, usando como valor o schema de autores) e como valor dessa propriedade, referenciar o documento do autor desejado, passando seu ID (teoricamente é possível usar qualquer propriedade, como nome, por exemplo, mas na aula foi usado o ID). Logo, é possível capturar o ID do autor em req.body.
        const novoLivro = req.body
         try {
            // 2. Com o ID do autor extraído de req.body (da propriedade "autor"), faz-se a busca do documento do autor para retorná-lo à variável
            const autorEncontrado = await autor.findById(novoLivro.autor);
            // 3. Através do Spread operator, monta-se um "objetão" com as propriedades de "novoLivro" (que foram as propriedades passadas em req.body, na requisição) junto com as propriedades de "autorEncontrado", que se "espalharão" dentro da propriedade "autor".
            // NOTA: Não dá para apenas passar/fazer "autor: autorEncontrado", pois o objeto/documento "autorEncontrado" contém outras propriedades "não interessantes" ao MongoDB e, também, na verdade, as propriedades que queremos estarão dentro da propriedade (que também é um objeto, por isso a acessamos e o spread é acessível nela) "._DOC". 
            // LEMBRANDO QUE PARA PASSAR UM SPREAD DE UM OBJETO A UMA PROPRIEDADE NOMEADA (AUTOR, NO CASO), É NECESSÁRIO PASSAR EM FORMATO DE OBJETO, TRANSFORMANDO A PROPRIEDADE EM UM OBJETO COM PROPRIEDADES DO SPREAD, SENÃO (sem os colchetes), FICA UM ERRO DE SINTAXE.
            // Por que alguém recorre a _doc?
            // ***** Se você fizer { ...autorEncontrado } direto numa instância de Mongoose Document, o espalhamento (spread) não se comporta como um JSON comum: ele pode não copiar os campos do schema de forma previsível ou trazer propriedades internas da instância. Acessar ._doc tenta pegar o "miolo" de dados diretamente. O mesmo vale para ...novoLivro: se novoLivro também for um Document do Mongoose (e não um req.body já plano), espalhar com ... pode não trazer todos os campos esperados.
            const livroMontado = { ...novoLivro, autor: { ...autorEncontrado._doc } };
            // 4. Agora, com o documento/objeto que foi criado e "juntado" a partir dos dados da requisição e dados do autor buscado, cria-se no banco de dados o objeto resultante
            const livroCriado = await livro.create(livroMontado);
            res.status(200).json({ message: 'Objeto criado com sucesso.', livro: livroCriado });
        } catch (erro) {
            res.status(500).json({ message: `${erro.message}, Falha ao cadastrar livro.` });
        };
    };

    // PUT
    static async atualizaLivro(req, res) {
        // Procura um livro por ID e ATUALIZA o livro procurado. 
        // **NOTA: findByIdAndUpdate precisa de DOIS parâmetros, respectivamente:
        // 1. o ID o livro a ser atualizado
        // 2. INFORMAÇÕES que se quer ATUALIZAR, ou seja, captado através de req.body enviado pelo cliente
        // NOTA-SE que, pelo visto, o método não retorna o objeto atualizado. Por isso, a response é apenas uma mensagem
        try {
            await livro.findByIdAndUpdate(req.params.id, req.body);
            res.status(200).json({ message: 'Livro atualizado.' });
        } catch (erro) {
            res.status(500).json({ message: `${erro.message}: Falha na atualização.` });
        };
    };

    // DELETE (deleta um livro via ID)
    static async deletaLivro(req, res) {
        try {
            await livro.findByIdAndDelete(req.params.id);
            res.status(200).json({ message: 'Livro deletado com sucesso.' })
        } catch (erro) {
            res.status(500).json({ message: `${erro.message}: Falha na remoção.` })
        };
    };
};

export default LivroController;



// *APAGAR DEPOIS* pesquisar o pq isso aqui precisa ser uma class, de que forma a função recebe req e res já que a função não é declarada com parentesis (e o pq de ser passada assim) e o que é o app.Router()


// Os controllers atuam como intermediários entre a camada responsável pelo recebimento dos inputs de dados, que em nossa API está sendo feito através das rotas, e os models. Controllers também são a camada responsável pelo “caminho inverso”, pegando o resultado do processamento feito pelos models e “repassando” de volta.

// **SÃO OS CONTROLLERS QUE MANEJAM AS REQUISIÇÕES E RESPOSTAS: Dentro do controller é onde fica centralizado toda a lógica que está relacionada às ações que podem ser feitas para "livro", ou seja, o que as rotas (no arquivo de rotas, na configuração de rota, na função callback) vão chamar para executar as operações e, também, o MANEJO das REQUISIÇÕES E RESPOSTAS correspondentes (ou seja, a parte da lógica que interage e do que faz com o dado de uma requisição é transportado para cá ao invés de manter-se no arquivo em que a rota é criada e configurada, que também terá uma própria pasta e arquivos, modularizando-os). O controller é quem agora fará a INTERFACE com o banco de dados e o controller será passado, via export, ao arquivo/código de configuração da rota, para que seja executado lá.

// A classe controller terá vários métodos, um pra cada operação (lembrando, STATIC é usado para que possa-se acessar o método DIRETAMENTE da classe sem ter que precisar criar uma nova instância da classe para usar o método).

//  Em APIs construídas com Node.js/Express (ou frameworks parecidos) usando MongoDB e Mongoose, os Controllers são a camada responsável por lidar com a requisição HTTP, coordenar a lógica da operação e montar a resposta que volta para o cliente. Pense neles como o "gerente de atendimento" daquela rota: ele não define o endereço da rua (isso é papel das Rotas) e não define o formato exato do documento no banco (isso é papel do Model do Mongoose), mas recebe o pedido, aciona o banco e devolve o resultado com o status HTTP adequado.

// Principais responsabilidades de um Controller:
// 1. Extrair dados da requisição: Pegar parâmetros da URL (req.params), filtros (req.query) ou corpo da requisição (req.body).
// 2. Orquestrar operações no Mongoose: Executar consultas e mutações (find, findById, create, findByIdAndUpdate, deleteOne etc.).
// 3. Tratar erros e status HTTP: Decidir se a resposta deve ser 200, 201, 400 (dado inválido), 404 (não encontrado) ou 500 (erro interno).
// 4. Formatar a saída: Retornar um JSON consistente (por exemplo, o documento criado, uma lista ou uma mensagem de erro clara).

// Como os Controllers se encaixam na arquitetura
// Em uma estrutura clássica de API REST com Mongoose, o fluxo costuma seguir esta separação:
// 1. Camada ROUTES:
// - Responsabilidade principal: Mapeia URL e método HTTP (GET, POST, etc.) para uma função.
// - Exemplo: POST /api/tasks chama taskController.createTask

// 2. Camada CONTROLLERS:
// - Responsabilidade principal: Lê req.body / req.params / req.query, chama o Model, trata erros e envia res.status(...).json(...).
// - Exemplo: Valida dados básicos, cria a tarefa no Mongoose e retorna 201 Created.

// 3. Camada MODELS (MONGOOSE):
// - Responsabilidade principal: Define o Schema e interage diretamente com a coleção no MongoDB.
// - Exemplo: Task.create(...), Task.findById(...)


// NOTA: Boa prática importante nos estudos:
// Quando o projeto começa a crescer e uma operação envolve várias regras de negócio (por exemplo: checar permissões, disparar e-mail, atualizar múltiplas coleções ou usar transações), muitos desenvolvedores movem essas regras para uma camada de Services e deixam o Controller mais enxuto — focado apenas em HTTP (req e res). Para APIs menores ou CRUDs iniciais, manter a lógica direto no Controller já funciona muito bem.









// EMBEDDING VS REFERENCE

// - EMBEDDING:
// Ao contrário do SQL, o MongoDB segue o princípio de “dados que são acessados juntos devem ser armazenados juntos”.
// Pensando assim, embedding significa incorporar dados que são relacionados e inseri-los em um documento. É usado para simplificar as consultas (queries) aos dados e melhorar a performance geral das ferramentas nas consultas.
// Veja abaixo um exemplo de documento autor com um array de livros incorporado ao restante dos dados. Arrays de objetos são uma forma comum de embedding de dados:

// {
//  "_id": ObjectId("579a7256f245878acabac457c"),
//  "nome": "JRR Tolkien",
//  "livros": [
//    {"titulo": "O Senhor dos Anéis", "paginas": 500},
//    {"titulo": "O Hobbit", "paginas": 200},
//    {"titulo": "O Silmarillion", "paginas": 400}
//  ]
// }

// Porém, incorporar dados em um único documento pode criar documentos muito grandes, o que pode acabar prejudicando a performance da aplicação, pois um documento deve ser carregado em memória por inteiro. Além disso, pode também fazer com que novos dados sejam incorporados indefinidamente a um único objeto e aumentando o tamanho em bytes além do limite de 16 mb por documento de um objeto BSON.





// - REFERENCING:
// Referencing significa fazer referência a documentos em outra coleção. Nesse caso, os dados são guardados em coleções separadas, mas ainda é importante que mantenham vínculo entre eles. A referência é feita através de um campo específico do documento, normalmente o campo id ou equivalente.
// A agregação de dados via reference visa evitar duplicação de dados (um aspecto muito importante no SQL, também chamada de “normalização de dados”) e também gerenciar o tamanho dos documentos para evitar a criação de documentos muito grandes, que prejudicariam a performance do sistema.
// Por outro lado, a junção de dados via referência faz com que uma consulta se transforme em duas ou várias. Por exemplo, uma consulta aos dados de um livro resultaria em consultas tanto na coleção livros quanto na coleção autores, o que consome mais recursos e pode impactar a performance de leitura. Exemplo (NOTA-SE QUE AO INVÉS DO DADO EM SI, OS ELEMENTOS SÃO IDs QUE APONTAM A OUTRO DOCUMENTO E COLEÇÃO):

// {
//  "_id": ObjectId("9gPOwsIJaf5knkzpvYNlk9flz"),
//  "nome": "JRR Tolkien",
//  "livros": [
//    ObjectId("ctstNHEEKCLwTN7gN7KgNprYb"),
//    ObjectId("qdQwKNumukFzuSYh58WKLN3TV"),
//    ObjectId("KNUeheO0UbtpFYwLuJpdwbD5P")
//  ]
// }



// Abaixo segue um resumo dos prós e contras de cada um dos métodos.

// | 	 |               	**Embedding**               	|
// |:---:|:-------------------------------------------------:|
// | PRO | Dados retornados em uma única consulta        	|
// | PRO | atualização e exclusão de dados em única operação|
// | CON | duplicação de dados                           	|
// | CON | documentos maiores                            	|
// | 	 |              	**Referencing**              	|
// | PRO | Não há duplicação de dados                    	|
// | PRO | documentos menores                            	|
// | CON | necessário "unir" dados de múltiplos documentos  |


// Quando utilizar um ou outro?
// A resposta é depende, pois isso passa pela prática de modelagem de dados e também pelas características de cada tipo de dado e coleção. Neste curso não vamos avançar nesse tópico, pois modelagem é um assunto para seu próprio curso.