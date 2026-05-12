class CalculatorController {
  #form;
  #calculator;

  constructor(elemResult, elemCalc) {
    this.#form = new FormCalcView(this, elemResult, elemCalc);
    this.#calculator = new Calculator(this, this.#form);
    this.#reset();
  }

  #reset() {
    this.#calculator.resetAllData();
    this.#form.resetAllData();
  }

  #notifyEventKeyPress() {
    if (!SysUtils.isNullObject(this.#form) && !SysUtils.isNullObject(this.#calculator)) {
      this.#form.onUpdate(
        this.#calculator.blocked,
        this.#calculator.isEqual,
        this.#calculator.existsError,
        this.#calculator.result,
        this.#calculator.textCalculator
      );
    }
  }

  #setClassEventClick(elem, add, classText) {
    if (add) SysUtils.addClassesElements(elem, classText);
    else SysUtils.removeClassesElements(elem, classText);
  }

  #getClassElemClicked(key) {
    const result = [];
    switch (key) {
      case 13: result.push('bt-eq-ck'); break;
      case 42:
      case 43:
      case 45:
      case 47: result.push('bt-ac-ck'); break;
      default: result.push('bt-gd-ck');
    }
    result.push('bt-shw-ck');
    return result;
  }

  #getKeyCodeButton(key) {
    return SysUtils.isDecimalSeparator(key) ? 46 : key;
  }

  // Applies visual feedback to the button element directly (not parentNode)
  #applyEventClick(key, elem) {
    if (!SysUtils.isNullObject(elem)) {
      const classText = this.#getClassElemClicked(key);
      setTimeout(this.#setClassEventClick, 80, elem, true, classText);
      setTimeout(this.#setClassEventClick, 220, elem, false, classText);
    }
  }

  executeKey(e) {
    if (SysUtils.isDecimalSeparator(e.keyCode) || (e.keyCode >= 48 && e.keyCode <= 57)) {
      this.#calculator.blocked = (!this.#form.numberPressed(e.key));
    } else {
      switch (e.keyCode) {
        case 8: this.#form.backSpacePressed(); break;
        case 13: this.#calculator.operator = this.#calculator.operators.EQUAL; break;
        case 27: this.#reset(); break;
        case 42: this.#calculator.operator = this.#calculator.operators.TIMES; break;
        case 43: this.#calculator.operator = this.#calculator.operators.PLUS; break;
        case 45: this.#calculator.operator = this.#calculator.operators.MINUS; break;
        case 47: this.#calculator.operator = this.#calculator.operators.DIV; break;
        case 120: this.#form.changeToNegative(); break;
      }
    }

    this.#notifyEventKeyPress();

    if (e.code !== 'onclick') {
      const btnId = 'btn' + this.#getKeyCodeButton(e.keyCode);
      this.#applyEventClick(e.keyCode, document.getElementById(btnId));
    }
  }
}
