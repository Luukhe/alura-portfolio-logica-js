// Spread com array: enquanto o spread com objetos espalha as PROPRIEDADES, spread com arrays espalham-se os ELEMENTOS do array.
// NOTA-SE: QUANDO TRABALHAMOS COM OBJETOS UTILIZAMOS AS CHAVES NO USO DO SPREAD, QUANDO TRABALHAMOS COM ARRAYS UTILIZAMOS OS COLCHETES

const frutas = ['Maçã', 'Banana', 'Goiaba'];

const maisFrutas = ['Uva', 'Morango', 'Kiwi'];

const cloneFrutas = [...frutas]
console.log(cloneFrutas);

// Junção de arrays usando spread
const todasAsFrutas = [...frutas, ...maisFrutas];
console.log(todasAsFrutas);

// REST com arrays:
// ***** NOTA: Nesse exemplo, diferente do uso do REST com objetos, o qual é necessário utilizar o nome da variável com o mesmo nome da propriedade, no uso do rest com array o que importará será a ORDEM (no caso do exemplo, as primeiras duas variáveis poderiam ter qualquer nome, ainda pegariam o primeiro e o segundo elemento do array)
// O comportamento da remoção dos dois primeiros elementos no array de "restante" devido à criação das variáveis ainda permanecerá (array "restante" não contará com os dois primeiros elementos do array "todasAsFrutas" pois estão sendo alocados às variáveis "primeira" e "segunda").
const [primeira, segunda, ...restante] = todasAsFrutas;
console.log(primeira);
console.log(segunda);
console.log(restante);


// spread operator é utilizado no REST