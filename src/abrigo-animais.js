class AbrigoAnimais {
  constructor() {
    this.pets = {
      Rex:  { type: 'dog',   toys: ['RATO', 'BOLA'] },
      Mimi: { type: 'cat',   toys: ['BOLA', 'LASER'] },
      Fofo: { type: 'cat',   toys: ['BOLA', 'RATO', 'LASER'] },
      Zero: { type: 'cat',   toys: ['RATO', 'BOLA'] },
      Bola: { type: 'dog',   toys: ['CAIXA', 'NOVELO'] },
      Bebe: { type: 'dog',   toys: ['LASER', 'RATO', 'BOLA'] },
      Loco: { type: 'turtle', toys: ['SKATE', 'RATO'] }
    };

    this.toysValid = new Set(
      Object.values(this.pets).flatMap(p => p.toys)
    );
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    if (ordemAnimais === undefined) {
      ordemAnimais = brinquedosPessoa2;
      brinquedosPessoa2 = '';
    }

    const person1Toys = this._parseToys(brinquedosPessoa1);
    const person2Toys = brinquedosPessoa2
      ? this._parseToys(brinquedosPessoa2)
      : { ok: true, list: [] };

    if (!person1Toys.ok || !person2Toys.ok) {
      return { erro: 'Brinquedo inválido', lista: null };
    }

    const adoptionOrder = this._parsePets(ordemAnimais);
    if (!adoptionOrder.ok) {
      return { erro: 'Animal inválido', lista: null };
    }

    const person1 = { count: 0, catToysUsed: new Set() };
    const person2 = { count: 0, catToysUsed: new Set() };

    const result = [];

    for (const name of adoptionOrder.list) {
      const pet = this.pets[name];

      const p1ok = this._canAdopt(pet, person1Toys.list, person1);
      const p2ok = this._canAdopt(pet, person2Toys.list, person2);

      let destiny = 'abrigo';

      if (p1ok && p2ok) {
        destiny = 'abrigo';
      } else if (p1ok) {
        destiny = 'pessoa 1';
        this._confirmAdoption(pet, person1);
      } else if (p2ok) {
        destiny = 'pessoa 2';
        this._confirmAdoption(pet, person2);
      }

      result.push(`${name} - ${destiny}`);
    }

    return { erro: null, lista: result.sort((a, b) => a.localeCompare(b, 'pt-BR')) };
  }

  _parseToys(text) {
    if (!text) return { ok: true, list: [] };
    const parts = text.split(',').map(s => s.trim().toUpperCase());
    if (parts.length === 0 || parts.some(s => s === '')) return { ok: false };
    if (this._hasDuplicates(parts)) return { ok: false };
    if (parts.some(t => !this.toysValid.has(t))) return { ok: false };
    return { ok: true, list: parts };
  }

  _parsePets(text) {
    if (!text) return { ok: false };
    const parts = text.split(',').map(s => s.trim());
    if (parts.length === 0 || parts.some(s => s === '')) return { ok: false };
    if (this._hasDuplicates(parts)) return { ok: false };
    if (parts.some(n => !this.pets[n])) return { ok: false };
    return { ok: true, list: parts };
  }

  _hasDuplicates(arr) {
    return new Set(arr).size !== arr.length;
  }

  _canAdopt(pet, personToys, person) {
    if (person.count >= 3) return false;

    if (pet === this.pets.Loco) {
      const hasAll = pet.toys.every(t => personToys.includes(t));
      return hasAll && person.count >= 1;
    }

    if (!this._matchesOrder(pet.toys, personToys)) return false;

    if (pet.type === 'cat') {
      for (const t of pet.toys) {
        if (person.catToysUsed.has(t)) return false;
      }
    }

    return true;
  }

  _confirmAdoption(pet, person) {
    person.count++;
    if (pet.type === 'cat') {
      for (const t of pet.toys) person.catToysUsed.add(t);
    }
  }

  _matchesOrder(seq, arr) {
    let i = 0;
    for (const item of arr) {
      if (item === seq[i]) i++;
      if (i === seq.length) return true;
    }
    return false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
