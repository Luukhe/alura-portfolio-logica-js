import readline from 'readline'


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let acertos = 0;

console.log('Bem-vindo(a) ao Quis de JavaScript! \n')
console.log('Responda a questão com a letra correta: a, b ou c \n')

rl.question('1) Qual palavra usamos para criar uma função?\n(a) define \n(b) function \n(c) create\n>', (resposta1) => {

    if (resposta1 === 'b') {
        acertos++
    };

    rl.question('2) Qual dessas é uma estrutura de repetição?\n(a) loopar \n(b) repeat \n(c) for\n>', (resposta2) => {

        if (resposta2 === 'c') {
            acertos++
        };

        rl.question('3) Qual valor é considerado "falsy" em JavaScript?\n(a) 1 \n(b) 0 \n(c) texto\n>', (resposta3) => {

            if (resposta3 === 'b') {
                acertos++
            };

            if (acertos === 0) {
                console.log(`Você obteve ${acertos} acertos e precisa estudar mais!`)
            } else if (acertos === 1) {
                console.log(`Você obteve ${acertos} acerto. Está no caminho certo!`)
            } else if (acertos === 2) {
                console.log(`Você obteve ${acertos} acertos. Muito bem!`)
            } else {
                console.log(`Você obteve ${acertos} acertos. Perfeito!`)
            }
            
            rl.close()
        });
    });
});

