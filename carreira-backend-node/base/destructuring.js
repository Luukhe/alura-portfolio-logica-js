const pessoa = {
    nome: "Nathália",
    idade: 20,
    profissao: 'Estudante'
};

// Isso é o destructuring, o mesmo usado no exemplo dos objetos no "spreadRest.js" (que, na verdade, eu que precocemente escrevi lá, e não o professor)
// Por padrão, o nome das variáveis criadas na desestruturação (destructuring) precisa ser exatamente o mesmo das propriedades do objeto.
const { nome, idade } = pessoa;

console.log(nome);
console.log(idade);


// Exemplo de destructuring sendo feito dentro de parâmetro de função
function saudacao({ nome, idade }) {
    console.log('Olá,', nome)

    if (idade > 18) {
        console.log('Maior de idade.');
    };
};

saudacao(pessoa);