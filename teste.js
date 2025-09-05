import { AbrigoAnimais } from './src/abrigo-animais.js';

const abrigo = new AbrigoAnimais();

const testes = [
  {
    descricao: 'Adoção válida de Rex e Fofo',
    entrada: ['RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo'],
    esperado: { lista: ['Fofo - abrigo', 'Rex - pessoa 1'] }
  },
  {
    descricao: 'Animal inválido',
    entrada: ['CAIXA,RATO', 'RATO,BOLA', 'Lulu'],
    esperado: { erro: 'Animal inválido' }
  },
  {
    descricao: 'Brinquedo duplicado',
    entrada: ['RATO,BOLA,RATO', 'NOVELO,LASER', 'Rex,Fofo'],
    esperado: { erro: 'Brinquedo inválido' }
  },
  {
    descricao: 'Intercalamento de brinquedos',
    entrada: ['BOLA,LASER', 'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola'],
    esperado: { lista: ['Bola - abrigo', 'Fofo - pessoa 2', 'Mimi - abrigo', 'Rex - abrigo'] }
  },
  {
    descricao: 'Dois tentam adotar o mesmo gato',
    entrada: ['BOLA,LASER', 'BOLA,LASER', 'Mimi'],
    esperado: { lista: ['Mimi - abrigo'] }
  },
  {
    descricao: 'Limite de três animais por pessoa',
    entrada: ['RATO,BOLA,LASER,CAIXA,NOVELO', 'RATO,BOLA,LASER,CAIXA,NOVELO', 'Rex,Bola,Bebe,Mimi,Zero'],
    esperado: { lista: ['Bebe - pessoa 1', 'Bola - pessoa 1', 'Fofo - pessoa 2', 'Mimi - pessoa 2', 'Rex - pessoa 1', 'Zero - pessoa 2'] }
  },
  {
    descricao: 'Jabuti Loco sozinho',
    entrada: ['SKATE,RATO', 'SKATE,RATO', 'Loco'],
    esperado: { lista: ['Loco - abrigo'] }
  },
  {
    descricao: 'Jabuti Loco com outro animal adotado',
    entrada: ['RATO,BOLA,SKATE', 'RATO,BOLA,SKATE', 'Rex,Loco'],
    esperado: { lista: ['Loco - pessoa 1', 'Rex - pessoa 1'] }
  },
   {
    descricao: 'Nenhum brinquedo suficiente para adoção',
    entrada: ['LASER', 'RATO', 'Rex'],
    esperado: { lista: ['Rex - abrigo'] }
  },
  {
    descricao: 'Pessoa tenta adotar mais de três animais',
    entrada: ['RATO,BOLA,LASER,CAIXA', 'RATO,BOLA,LASER,CAIXA', 'Rex,Bola,Bebe,Zero,Mimi'],
    esperado: { lista: ['Rex - pessoa 1', 'Bola - pessoa 1', 'Bebe - pessoa 1', 'Zero - pessoa 2', 'Mimi - pessoa 2'] }
  },
  {
    descricao: 'Animal com brinquedos em ordem diferente para pessoa',
    entrada: ['BOLA,RATO', 'RATO,BOLA', 'Rex'],
    esperado: { lista: ['Rex - pessoa 2'] }
  },
  {
    descricao: 'Todos os animais vão para abrigo',
    entrada: ['LASER', 'NOVELO', 'Rex,Fofo,Bola'],
    esperado: { lista: ['Bola - abrigo', 'Fofo - abrigo', 'Rex - abrigo'] }
  },
  {
    descricao: 'Loco com outro animal já adotado',
    entrada: ['RATO,BOLA', 'RATO,BOLA', 'Rex,Loco'],
    esperado: { lista: ['Loco - pessoa 1', 'Rex - pessoa 1'] }
  },
  {
    descricao: 'Animal repetido na ordem',
    entrada: ['RATO,BOLA', 'RATO,BOLA', 'Rex,Rex'],
    esperado: { erro: 'Animal inválido' }
  }
];

for (const { descricao, entrada, esperado } of testes) {
  const resultado = abrigo.encontraPessoas(...entrada);
  const passou = JSON.stringify(resultado) === JSON.stringify(esperado);
  console.log(`${descricao}: ${passou ? '✅ Passou' : '❌ Falhou'}`);
  console.log('Resultado:', resultado);
  console.log('Esperado :', esperado);
  console.log('-----------------------------------');
}
