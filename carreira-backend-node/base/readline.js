import readline from 'readline';

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


leitor.question('Qual é o seu nome? ', (nome) => {
    console.log(`Olá, ${nome}!`);
    console.log('Boas vindas ao nosso sistema.');

    leitor.question('Qual é a sua idade? ', (idade) => {
        if (idade > 18) {
            console.log(`Idade de ${idade} é maior de idade.`)
        } else {
            console.log('Ainda não é maior de idade')
        }

        leitor.close()
    })
});

