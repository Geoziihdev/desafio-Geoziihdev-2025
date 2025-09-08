const animais = {
  Rex: { tipo: 'cão', brinquedos: ['RATO','BOLA'] },
  Mimi: { tipo: 'gato', brinquedos: ['BOLA','LASER'] },
  Fofo: { tipo: 'gato', brinquedos: ['BOLA','RATO','LASER'] },
  Zero: { tipo: 'gato', brinquedos: ['RATO','BOLA'] },
  Bola: { tipo: 'cão', brinquedos: ['CAIXA','NOVELO'] },
  Bebe: { tipo: 'cão', brinquedos: ['LASER','RATO','BOLA'] },
  Loco: { tipo: 'jabuti', brinquedos: ['SKATE','RATO'] }
};

const todosBrinquedos = ['RATO','BOLA','LASER','CAIXA','NOVELO','SKATE'];

function validarEntrada(brinquedosStr, ordemAnimaisStr) {
  const brinquedos = brinquedosStr.split(',');
  
  const duplicados = brinquedos.filter((item, i, arr) => arr.indexOf(item) !== i);
  if (duplicados.length > 0) return { erro: 'Brinquedo inválido' };

  for (const b of brinquedos) {
    if (!todosBrinquedos.includes(b)) return { erro: 'Brinquedo inválido' };
  }

  for (const animal of ordemAnimaisStr.split(',')) {
    if (!animais[animal]) return { erro: 'Animal inválido' };
  }

  return null;
}

function pessoaPodeAdotar(animal, brinquedosPessoa, adotados) {
  const bAnimal = animal.brinquedos;

  if (animal.tipo === 'gato') {

    let index = 0;
    for (const b of brinquedosPessoa) {
      if (b === bAnimal[index]) index++;
      if (index === bAnimal.length) return true;
    }
    return false;
  }

  if (animal.tipo === 'cão') {
    let i = 0;
    for (const b of brinquedosPessoa) {
      if (b === bAnimal[i]) i++;
    }
    return i === bAnimal.length;
  }

  if (animal.tipo === 'jabuti') {
    return Object.values(adotados).some(qt => qt > 0);
  }

  return false;
}
class AbrigoAnimais {
  encontraPessoas(brinquedos1Str, brinquedos2Str, ordemAnimaisStr) {
    const err1 = validarEntrada(brinquedos1Str, ordemAnimaisStr);
    const err2 = validarEntrada(brinquedos2Str, ordemAnimaisStr);
    if (err1) return err1;
    if (err2) return err2;

    const lista = [];
    const p1 = brinquedos1Str.split(',');
    const p2 = brinquedos2Str.split(',');
    const adotados = { 'pessoa 1': 0, 'pessoa 2': 0 };

    for (const nomeAnimal of ordemAnimaisStr.split(',')) {
      const animal = animais[nomeAnimal];
      const podeP1 = adotados['pessoa 1'] < 3 && pessoaPodeAdotar(animal, p1, adotados);
      const podeP2 = adotados['pessoa 2'] < 3 && pessoaPodeAdotar(animal, p2, adotados);

      if (podeP1 && !podeP2) { 
        lista.push(`${nomeAnimal} - pessoa 1`); 
        adotados['pessoa 1']++; 
      }
      else if (!podeP1 && podeP2) { 
        lista.push(`${nomeAnimal} - pessoa 2`); 
        adotados['pessoa 2']++; 
      }
      else { 
        lista.push(`${nomeAnimal} - abrigo`); 
      }
    }

    lista.sort();
    return { lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
