import { AbrigoAnimais } from './src/abrigo-animais.js';

const abrigo = new AbrigoAnimais();

const resultado = abrigo.encontraPessoas('RATO,BOLA','RATO,NOVELO','Rex,Fofo');
console.log('Teste 1:', resultado);

resultado = abrigo.encontraPessoas('CAIXA,RATO','RATO,BOLA','Lulu');
console.log('Teste 2:', resultado);

resultado = abrigo.encontraPessoas('RATO,BOLA,RATO','NOVELO,LASER','Rex,Fofo');
console.log('Teste 3:', resultado);

resultado = abrigo.encontraPessoas('BOLA,LASER','BOLA,NOVELO,RATO,LASER','Mimi,Fofo,Rex,Bola');
console.log('Teste 4:', resultado);
