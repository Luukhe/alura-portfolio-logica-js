



// const nomeUsuario = fetch('https://dummyjson.com/users/1')
// .then(res => res.json())

// console.log(await nomeUsuario)
// console.log(await usuarios.then(a => a.firstName))
// usuarios.then(a => console.log(a.firstName))




// const nomeUsuario = fetch('https://dummyjson.com/users/1')
// .then(res => res.json())
// .then(res => res.username);

// console.log(await nomeUsuario)






// fetch('https://dummyjson.com/users/1')
// .then(res => res.json())
// .then(res => {
//     console.log(res.username)
// });






// const token = fetch('https://dummyjson.com/user/login', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//         username: 'emilys',
//         password: 'emilyspass'
//     })
// })
// .then(res => {
//     return res.json()
// })
// // .then(res => {
// //     return res.accessToken
// // })


// console.log(await token)







// fetch('https://rickandmortyapi.com/api/character')
// .then(res => res.json())
// .then(res => console.log(res.results[0].name))





// const linkUsers = 'https://dummyjson.com/users/';
// const linkLogin = 'https://dummyjson.com/user/login';

// const user = {
//     username: 'emilys',
//     password: 'emilyspass'
// };

// const token = fetch(linkLogin, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(user)
// })
// .then(res => res.json())


// console.log(await token.then(res => res.accessToken))



// let token = null;
// const urlLogin = 'https://dummyjson.com/user/login';

// fetch(urlLogin, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//         username: 'emilys',
//         password: 'emilyspass'
//     })
// })
// .then(res => res.json())
// .then(res => {
//     token = res.accessToken
//     // Console.log/lógica tem que ser feito dentro do .then, pois aqui as operações são assíncronas. Caso feito o console.log fora, retornará null, pois o console.log, por ser SÍNCRONO, é executado primeiro do que a requisição
//     console.log(token)
// });



// IA:

// Boa tarde!

// Para armazenar e utilizar o dado de uma requisição feita com fetch() e .then(), você deve lembrar que requisições HTTP são assíncronas. Isso significa que o JavaScript continua executando o código enquanto espera a resposta do servidor chegar. Por isso, o armazenamento e o uso do dado devem acontecer dentro do bloco .then().

// Aqui está a explicação passo a passo com exemplos práticos.

// Exemplo Prático com .then()
// Para pegar o dado de uma API, precisamos de duas etapas com .then():

// Converter a resposta bruta para JSON (ou outro formato).

// Acessar o dado convertido e armazená-lo em uma variável.

// JavaScript
// // Variável onde vamos armazenar o dado
// let dadosUsuario = null;

// // Fazendo a requisição
// fetch('https://jsonplaceholder.typicode.com/users/1')
//   .then(response => {
//     // Verifica se a requisição deu certo
//     if (!response.ok) {
//       throw new Error('Erro na requisição: ' + response.status);
//     }
//     // Converte a resposta para JSON
//     return response.json();
//   })
//   .then(dados => {
//     // AQUI é onde o dado está disponível!
//     dadosUsuario = dados; 
    
//     console.log('Dado armazenado com sucesso:', dadosUsuario);
//     console.log('Nome do usuário:', dadosUsuario.name);
//   })
//   .catch(erro => {
//     console.error('Ocorreu um erro:', erro);
//   });

// // ATENÇÃO: Se você tentar dar um console.log(dadosUsuario) aqui fora,
// // ele aparecerá como 'null' porque o código assíncrono ainda não terminou.
// O ponto crítico: Assincronicidade
// Um erro muito comum é tentar usar a variável logo abaixo da chamada do fetch:

// JavaScript
// let meuDado = null;

// fetch('https://api.exemplo.com/dados')
//   .then(res => res.json())
//   .then(data => {
//     meuDado = data;
//   });

// // ISSO VAI FALHAR / RETORNAR NULL:
// console.log(meuDado); // O JavaScript roda esta linha ANTES da API responder!
// Para contornar isso, qualquer lógica que dependa do dado obtido deve ser chamada de dentro do último .then() ou de dentro de uma função acionada por ele.

// ******* Então, lembrando que a lógica deve ser feita DENTRO DO THEN (ou talvez a minha ideia do await também possa funcionar, nos primeiros exemplos)