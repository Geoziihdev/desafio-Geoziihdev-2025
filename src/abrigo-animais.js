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
      if (tipoAnimal === 'jabuti') return true; // Loco aceita qualquer ordem
      let index = 0;
      for (const b of brinquedosPessoa) {
        if (b === brinquedosAnimal[index]) index++;
        if (index === brinquedosAnimal.length) return true;
      }
      return false;
    };

    for (const nomeAnimal of animaisOrdem) {
      const animal = this.animais[nomeAnimal];
      
  }
}

export { AbrigoAnimais as AbrigoAnimais };
