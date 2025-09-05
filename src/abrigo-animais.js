class AbrigoAnimais {
  constructor() {
  
    this.animais = {
      rex: { tipo: 'cão', brinquedo: ['RATO', 'BOLA'] },
      Mimi: {tipo: 'gato', brinquedo: ['BOLA', 'LASER'] },
      Fofo: {tipo: 'gato', brinquedo: ['BOLA', 'RATO', 'LASER' ]},
       Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
    this.limiteAnimais = 3; 
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = brinquedosPessoa1.split(',').map(b => b.trim().toUpperCase());
    const pessoa2 = brinquedosPessoa2.split(',').map(b => b.trim().toUpperCase());
    const animaisOrdem = ordemAnimais.split(',').map(a => a.trim());

    const todosBrinquedos = [...pessoa1, ...pessoa2];
    if (todosBrinquedos.length !== new Set(todosBrinquedos).size) {
      return { erro: 'Brinquedo inválido' };
    }

     if (animaisOrdem.length !== new Set(animaisOrdem).size) {
      return { erro: 'Animal inválido' };
    }
    for (const animal of animaisOrdem) {
      if (!this.animais[animal]) return { erro: 'Animal inválido' };
    }

    let contagemPessoa1 = 0;
    let contagemPessoa2 = 0;
    const animaisAdotados = [];
    const resultado = [];

     const atendeBrinquedos = (brinquedosPessoa, brinquedosAnimal, tipoAnimal) => {
      if (tipoAnimal === 'jabuti') return true; 
      let index = 0;
      for (const b of brinquedosPessoa) {
        if (b === brinquedosAnimal[index]) index++;
        if (index === brinquedosAnimal.length) return true;
      }
      return false;
    };

    for (const nomeAnimal of animaisOrdem) {
      const animal = this.animais[nomeAnimal];

      let p1Pode = contagemPessoa1 < this.limiteAnimais &&
                   atendeBrinquedos(pessoa1, animal.brinquedos, animal.tipo);
      let p2Pode = contagemPessoa2 < this.limiteAnimais &&
                   atendeBrinquedos(pessoa2, animal.brinquedos, animal.tipo);

      if (animal.tipo === 'jabuti' && animaisAdotados.length === 0) {
        p1Pode = false;
        p2Pode = false;
      }

      let dono = 'abrigo';
      if (animal.tipo === 'gato') {
        if (p1Pode && !p2Pode) {
          dono = 'pessoa 1';
          contagemPessoa1++;
          animaisAdotados.push(nomeAnimal);
        } else if (!p1Pode && p2Pode) {
          dono = 'pessoa 2';
          contagemPessoa2++;
          animaisAdotados.push(nomeAnimal);
        } 
      } else { 
        if (p1Pode && !p2Pode) {
          dono = 'pessoa 1';
          contagemPessoa1++;
          animaisAdotados.push(nomeAnimal);
        } else if (!p1Pode && p2Pode) {
          dono = 'pessoa 2';
          contagemPessoa2++;
          animaisAdotados.push(nomeAnimal);
        } else if (p1Pode && p2Pode) {
          dono = 'abrigo';
        }
      }

      resultado.push(`${nomeAnimal} - ${dono}`);
    }

    resultado.sort();
    return { lista: resultado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
