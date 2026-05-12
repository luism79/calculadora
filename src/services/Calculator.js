const OPERATORS = {
  PLUS: '&plus;',
  MINUS: '&minus;',
  TIMES: '&times;',
  DIV: '&div;',
  EQUAL: '&Equal;'
};

class Calculator {
  #controller;
  #view;
  #operators;
  #operator;
  #number;
  #result;
  #error;
  #textCalc;

  constructor(controller, view) {
    this.#controller = controller;
    this.#operators = OPERATORS;
    this.#view = view;
    this.resetAllData();
  }

  // Private: creates a fresh operator state object (fixes shared-reference bug)
  #createOperatorState() {
    return { KEY: undefined, TYPED: undefined, OLD_TYPED: undefined, BLOCKED: false, ACTIVE: false };
  }

  #executeCalculation(calculate) {
    const op = this.isEqual ? this.#operator.TYPED : this.#operator.OLD_TYPED;

    if (calculate) {
      switch (op) {
        case this.#operators.PLUS: this.#result += this.#number; break;
        case this.#operators.MINUS: this.#result -= this.#number; break;
        case this.#operators.TIMES: this.#result *= this.#number; break;
        case this.#operators.DIV:
          this.#error = (this.#number === 0);
          this.#result = this.#error ? 0 : this.#result / this.#number;
          break;
      }
    } else {
      this.#result = this.#number;
    }

    this.#result = parseFloat(this.#result.toPrecision(12));
    this.blocked = (!SysUtils.isNullObject(this.#operator.TYPED));
    this.#operator.ACTIVE = (this.#getExistsOperator() && !this.isEqual);
  }

  #setNumber() {
    this.#number = (!SysUtils.isNullObject(this.#view)) ? this.#view.typedValue : 0;
  }

  #setInternalOperator(value) {
    this.#operator.KEY = value;
    this.#operator.OLD_TYPED = this.#operator.TYPED;
    if (value !== this.#operators.EQUAL) {
      this.#operator.TYPED = value;
    }
  }

  #getExistsOperator() {
    return !SysUtils.isNullObject(this.#operator.TYPED);
  }

  #setMessageCalculator(oldResult) {
    let text = '';
    const value = this.isEqual ? oldResult : this.#result;

    if (this.#error) {
      text = 'Não é possível dividir por zero';
    } else {
      if (this.#getExistsOperator()) {
        text = `${value} ${this.#operator.TYPED}`;
      }
      if (this.isEqual) {
        text += ` ${this.#number} = `;
      }
    }

    this.#textCalc = text.replaceAll('.', ',');
  }

  #setOperator(value) {
    const operatorChanged = (this.#operator.KEY !== value);
    this.#setInternalOperator(value);

    const calculate = (
      this.#operator.ACTIVE && !this.#operator.BLOCKED ||
      (this.isEqual && this.#getExistsOperator())
    );

    const oldResult = this.#result;
    if (!this.isEqual || operatorChanged) this.#setNumber();

    this.#executeCalculation(calculate);
    this.#setMessageCalculator(oldResult);
  }

  get textCalculator() { return this.#textCalc; }
  get isEqual() { return this.#operator.KEY === this.#operators.EQUAL; }
  get blocked() { return this.#operator.BLOCKED; }
  get operators() { return this.#operators; }
  get result() { return this.#result; }
  get existsError() { return this.#error; }

  set blocked(value) { this.#operator.BLOCKED = value; }
  set operator(value) { this.#setOperator(value); }

  resetAllData() {
    this.#error = false;
    this.#number = 0;
    this.#result = 0;
    this.#operator = this.#createOperatorState();
    this.#setOperator(undefined);
  }
}
