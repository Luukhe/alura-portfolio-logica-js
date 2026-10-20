// Spread operator

let camila1 = {
    nome: 'Camila',
    idade: 29,
    profissao: 'Desenvolvedora'
};

console.log('camila1:', camila1)

// Se o intuito for "clonar" um objeto, não funcionará, esse método estará apenas criando uma REFERÊNCIA do mesmo objeto e a propriedade não será atualizada, ou seja, desse jeito, existirão duas variáveis apontando para o mesmo objeto na memória
// const camila2 = camila1;
// camila2.idade = 30;


// Spread operator ESPALHA as propriedades do objeto "camila1" dentro do que será um objeto (nota-se os colchetes, o que indica a criação de um objeto) de camila2. As propriedades de "camila1" serão ESPALHADAS dentro dos colchetes e atribuídas a "camila2". A propriedade "idade" será reatribuída com sucesso, pois "camila2" será um objeto diferente de "camila1"
const camila2 = { ...camila1 };
camila2.idade = 30;
console.log('camila2 (clone de camila1 com idade alterada):', camila2);


// Spread operator dentro de um objeto: Reatribuição do objeto "camila1" com propriedades ESPALHADAS do objeto "camila2" (usando spread operator), com exceção da propriedade "profissao", que foi manualmente reatribuída (a propriedade "profissao" também entra no spread, mas está sendo reatribuída novamente, manualmente após o spread acontecer, fazendo com que a reatribuição manual seja a vigente).
camila1 = {
    ...camila2,
    profissao: 'Desenvolvedora Sênior',
    possuiCNH: true, // Nova propriedade atribuída
};

console.log(camila1)



// DESTRUCTURING
// MATCH DE NOME DE VARIÁVEL COM PROPRIEDADE: Criação de duas variáveis distintas ao mesmo tempo com o mesmo nome de propriedades contidas no objeto que está sendo atribuído. Nesse método (com os colchetes na declaração de uma variável), se caso a variável que está sendo declarada dentro dos colchetes tiver o mesmo nome de uma propriedade contida no objeto atribuído, a variável será criada contendo o valor da propriedade de mesmo nome.
// NOTA: Caso o nome da variável declarada nos colchetes não seja o mesmo de uma propriedade do objeto atribuído, retorna-se UNDEFINED.
const { possuiCNH, profissao, carro } = camila1;
console.log(possuiCNH);
console.log(profissao);
console.log(carro) // Retorna undefined pois não existe uma propriedade com o mesmo nome no objeto atribuído


// REST
// Nessa situação, há a criação tanto de uma variável quanto de um objeto, onde a variável (que é "nome") receberá o valor da propriedade "nome" do objeto que está sendo atribuído e o RESTO (por isso o nome no arquivo) das outras propriedades será ESPALHADA (usando spread) no objeto "restante" (que, diferente de uma variável comum, não precisará ter o mesmo nome de uma propriedade, já que será criado um OBJETO a partir dele, com as propriedades do objeto atribuído espalhadas).
// ***** NOTA IMPORTANTE: Usando esse método, apenas a variável receberá o valor da propriedade com o mesmo nome. O objeto criado a partir do spread NÃO CONTARÁ COM A PROPRIEDADE que está passando seu valor para a variável do mesmo nome, ou seja, o objeto "restante" NÃO TERÁ a propriedade "nome". "Nome" será uma variável específica SEPARADA do objeto criado.
const { nome, ...restante } = camila1;

console.log(nome);
console.log(restante);