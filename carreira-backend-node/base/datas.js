// Constrói uma nova instância (objeto) a partir da classe Date
const data = new Date();

// Mostrará a data/horário atual
// ** NOTA: O HORÁRIO RETORNADO SERÁ NO FORMATO "ISO 8061" e é assim, nesse formato que podemos usar para trafegar datas no formato de STRING
console.log(data)


// Exemplo de métodos herdados que fazem exatamente o que o nome sugere
// ***** NOTA: OS MÊSES NÃO VÃO DE 1 A 12 E SIM DE 0 A 11 (SENDO 0 = JANEIRO, 11 = DEZEMBRO), pois estão contidos em um ARRAY de meses.
console.log('Mês:', data.getMonth());
console.log('Ano:', data.getFullYear());
console.log('Dia do MÊS:', data.getDate()); // Esse é o método que pega o DIA DO MÊS, e não o getDay() (o getDayse refere ao DIA DA SEMANA, mas, em NÚMERO)
console.log('Dia da SEMANA:', data.getDay()); // Retorna o NÚMERO DO DIA DA SEMANA
console.log('Hora:', data.getHours());
console.log('Minutos:', data.getMinutes());


// Pode-se, também, instanciar uma NOVA DATA QUE QUISERMOS (QUALQUER DATA) A PARTIR DA CLASSE DATE.
// Ordem dos parâmetros: ANO, MÊS (0 A 11), DIA
// A instância ainda será no formato "ISO 8061"
const dataFicticia = new Date(2050, 5, 20);
console.log(dataFicticia);
console.log(dataFicticia.getFullYear()); // Retorna o ano passado no parâmetro da instância


// Também é possível instanciar uma data ESPECÍFICA que quisermos no formato de STRING do ISO 8061
// NOTA: Pode-se substituir o "T", na string, por DOIS PONTOS ":"
// NOTA 2: O "Z" no final indica o TIMEZONE (no caso, está sendo passado um timezone de 000, podendo ser convertido da maneira que quisermos)
const dataFicticia2 = new Date('2050-06-20T03:07:30.000Z');
console.log(dataFicticia2);
console.log(dataFicticia2.getFullYear());



// ******** Para RECEBERMOS DATAS CORRETAMENTE FORMATADAS DE ACORDO COM O PAÍS (Utilizando a primeira instância criada, data, que utiliza o horário/data atual)
console.log('Data formatada:', data.toLocaleDateString('pt-BR'));
console.log('Data formatada:', data.toLocaleDateString('en-US'));
console.log('Data formatada:', data.toLocaleDateString('cn-CN'));
console.log('Data formatada:', data.toLocaleDateString('fr-FR'));



// Utilizando a instância criada com DATA FICTÍCIA
console.log('Data (fictícia) formatada:', dataFicticia2.toLocaleDateString('pt-BR'));