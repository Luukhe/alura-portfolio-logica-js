import mongoose from 'mongoose';
import { autorSchema } from './Autor.js';

// Deve-se descrever QUAIS serão as propriedades do documento e, também, deve-se informar, como o valor da propriedade sendo um objeto, as CARACTERÍSTICAS daquela propriedade no "objeto-valor". Alguns exemplos: o tipo de dado (string, numero etc), se é obrigatório, qual o valor default (caso não seja preenchido)
const livroSchema = new mongoose.Schema({
    // Aparentemente, esse "ObjectId" é uma forma "especial" do mongoose de representar o ID da propriedade do objeto. ObjectId é utilizado para a CRIAÇÃO DE IDS ÚNICOS.
    // Também é possível, através do MESMO CAMINHO de funções, representar tipos primitivos/"normais", como number, string e ainda outros tipos diferentes (como date, buffer etc).
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo: { type: mongoose.Schema.Types.String, required: true },
    // Alternadamente ao caminho de funções acima que indicam um tipo de dado, também pode se passar um tipo de dado referenciando apenas o "tipo-classe" dela, como feito abaixo
    editora: { type: String },
    preco: { type: Number },
    paginas: { type: Number },
    // ******* INTEGRANDO/EMBEDDING/REFERENCIANDO UM OUTRO SCHEMA DENTRO DE UM SCHEMA: No caso do Mongoose, para criar essa "integração", apenas cria-se uma propriedade e passa-se como valor dela o SCHEMA que se quer "encorporar".
    // LEMBRANDO QUE: a forma que escrevemos os models/schemas vai depender do tipo de banco de dados utilizado e também da biblioteca que faz a interface. No caso do Mongoose, ele define que é dessa forma que deve ser feito para se JUNTAR DOIS SCHEMAS.
    // Passar autor: autorSchema diretamente configura um subdocumento embutido (embedded subdocument), um subschema.
    autor: autorSchema
}, { versionKey: false });
// O segundo parâmetro de Schema (o objeto com a propriedade versionKey), refere-se ao versionamento do MongoDB, mas é uma funcionalidade que não foi abordada/configurada (mas, quer dizer que não queremos versionar o Schema).




// **** IMPORTANTE: Aqui, cria-se o MODEL A PARTIR DO SCHEMA de livro acima
// ******** PRIMEIRO PARÂMETRO É DESTINADO A REFERENCIAR, COMO STRING, O ****NOME DA COLEÇÃO**** NO BANCO DE DADOS A QUAL O SCHEMA PERTENCERÁ
// *** Segundo parâmetro, o Schema montado para a coleção que se refere
// Então, basicamente estamos passando configurando qual esquema determinada coleção utilizará
const livro = mongoose.model('livros', livroSchema);


export default livro;






// Nossa API utiliza um banco MongoDB e a biblioteca Mongoose, então o código que escrevemos para criar o modelo utiliza a “sintaxe” da biblioteca. O código utilizado para definir um model varia de acordo com as diversas bibliotecas e frameworks que podem ser utilizados em uma API.


// * Models e Schemas são conceitos que são relacionados a APIs e bancos de dados de forma geral e não apenas do Mongoose/Mongo em si. Pode-se ver vários tipos de modelos e schemas diferentes para vários tipos de conexões com bancos de dados afora. No caso do Mongoose, essa é a forma que é definido um Schema.

// **** MODELS VS SCHEMA:

// Definições da aula: 
// Schema é um OBJETO DE CONFIGURAÇÃO que é usado pelo/para o Mongoose definir internamente qual será a ESTRUTURA e as PROPRIEDADES de um documento (no caso do arquivo em questão, um LIVRO, os quais as propriedades seriam, por exemplo: autor, título, preço etc. Ou seja, a DESCRIÇÃO DE UM DOCUMENTO LIVRO numa COLEÇÃO DE LIVROS).
// Modelo é um objeto que representa uma coleção na base de dados. O modelo em si é uma INTERFACE para que a API interaja com os documentos de uma coleção. Ou seja, no exemplo, temos o modelo LIVRO como uma INTERFACE para que a API INTERAJA COM A COLEÇÃO de livros que está na database. É o modelo que vai fornecer à API todos os métodos que conseguimos fazer com CRUD. 

// No Mongoose (biblioteca ODM para MongoDB em Node.js), a diferença central é que o Schema define a estrutura e as regras dos documentos, enquanto o Model é a classe construtora e interface que você usa para criar, consultar, atualizar e excluir documentos na coleção do banco de dados.

// Schema
// 1. O que é: Um "molde" ou planta baixa da estrutura de um documento.
// 2. Responsabilidade: Define campos, tipos de dados, valores padrão, validações, índices, hooks (middleware) e métodos.
// 3. Fala direto com o banco?: Não. Ele apenas descreve o formato e os comportamentos esperados.
// 4. Reutilização: Pode ser reutilizado como subdocumento dentro de outro Schema ou para gerar diferentes Models.

// Model:
// 1. O que é: Uma classe compilada a partir de um Schema, vinculada a uma coleção no MongoDB.
// 2. Responsabilidade: Executa operações no banco (find, findOne, create, updateOne, deleteOne) e instancia novos documentos (new Model(...)).
// 3. Fala direto com o banco?: Sim. É por meio dele que o Mongoose traduz chamadas para o MongoDB.
// 4. Reutilização: Geralmente corresponde a uma coleção específica (ex.: Model 'User' costuma mapear para a coleção users).

// Resumo mental rápido:
// Schema = Como o dado deve ser (campos, tipos, validações e regras).
// Model = A ferramenta para operar esses dados no MongoDB (instanciar documentos e rodar consultas).