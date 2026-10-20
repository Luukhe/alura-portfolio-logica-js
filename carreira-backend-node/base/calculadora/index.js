import { createInterface } from 'readline';
import { soma, subtracao, divisao, multiplicacao } from './operacoesMatematicas.js';

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Digite o primeiro número da operação:\n>', (n1) => {
    rl.question('Digite o segundo número da operação:\n>', (n2) => {
        rl.question('Digite o número para a operação desejada:\n1. Soma\n2. Subtração\n3. Divisão\n4. Multiplicação\n>', (operacao) => {
            n1 = Number(n1);
            n2 = Number(n2);

            let resultado = 0;

            if (operacao === '1') {
                resultado = soma(n1, n2);
            } else if (operacao === '2') {
                resultado = subtracao(n1, n2)
            } else if (operacao === '3') {
                resultado = divisao(n1, n2);
            } else if (operacao === '4') {
                resultado = multiplicacao(n1, n2);
            } else {
                console.log('Operação inválida')
            };

            console.log('O resultado da operação é:', resultado);
            rl.close();
        });
    });
});




// Pequenos testes de validação (feitos por mim, caso queira acrescentar no código):

// if (!/[1234]/.test(operacao)) {
//     console.log('Insira uma operação válida.');
//     rl.close()
//     return
// }

// if (!/[0-9]/.test(n2)) {
//     console.log('Insira um número válido');
//     rl.close()
//     return
// };

// if (!/[0-9]/.test(n1)) {
//     console.log('Insira um número válido');
//     rl.close()
//     return
// };