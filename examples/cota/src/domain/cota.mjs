// Domínio: Cota (value object) — regra pura, sem framework nem I/O.
// Invariante protegida: consumo nunca passa do limite (uso acima é bloqueado).

export class Cota {
  #limite;
  #consumo;

  constructor(limite, consumo = 0) {
    if (!Number.isInteger(limite) || limite < 0) throw new Error("limite inválido");
    this.#limite = limite;
    this.#consumo = consumo;
  }

  get consumo() { return this.#consumo; }
  get limite() { return this.#limite; }
  excedida() { return this.#consumo >= this.#limite; }

  // Tenta registrar um uso. Retorna true se permitido (e incrementa), false se bloqueado.
  registrarUso() {
    if (this.excedida()) return false;
    this.#consumo += 1;
    return true;
  }
}
