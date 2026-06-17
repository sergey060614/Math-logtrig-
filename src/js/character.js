export class Character {
  #stoned = false;
  #attack;
  #distance;

  constructor(attack) {
    if (new.target === Character) {
      throw new Error(
        "Класс Character нельзя инстанцировать напрямую. Используйте Magician или Daemon."
      );
    }
    this.#attack = attack;
    this.#distance = 0;
  }

  get distance() {
    return this.#distance;
  }

  set distance(value) {
    if (value < 0 || value > 10) {
      throw new Error("Расстояние должно быть от 0 до 10 клеток.");
    }
    this.#distance = value;
  }

  get stoned() {
    return this.#stoned;
  }

  set stoned(value) {
    this.#stoned = Boolean(value);
  }
  get attack() {
        return this.calculateAttack();
  }

  calculateAttack() {
    let resultAttack = this.#attack;
    const linearDecrease = Math.max(0, 100 - this.#distance * 10);
    resultAttack = (resultAttack * linearDecrease) / 100;
    if (this.#stoned && this.#distance > 0) {
      const debuff = Math.log2(this.#distance) * 5;
      resultAttack -= debuff;
    }

    return Math.max(0, resultAttack);
  }
}
