class FormCalcView {
  #controller;
  #elemResult;
  #elemCalc;
  #numTyped;
  #block;

  constructor(controller, elemResult, elemCalc) {
    this.#controller = controller;
    this.#elemResult = elemResult;
    this.#elemCalc = elemCalc;
    this.resetAllData();
  }

  #showDisplay(text) {
    if (!SysUtils.isNullObject(this.#elemResult))
      this.#elemResult.innerHTML = text;
  }

  #showDisplayCalc(msg) {
    if (msg.trim() === '') msg = '&nbsp;';
    if (!SysUtils.isNullObject(this.#elemCalc))
      this.#elemCalc.innerHTML = msg;
  }

  #applyClassError(add) {
    if (SysUtils.isNullObject(this.#elemResult)) return;
    if (add) this.#elemResult.classList.add('display-error');
    else this.#elemResult.classList.remove('display-error');
  }

  #adjustFontSize() {
    if (SysUtils.isNullObject(this.#elemResult)) return;
    const len = this.#numTyped.length;
    if (len > 14) this.#elemResult.style.fontSize = '30px';
    else if (len > 10) this.#elemResult.style.fontSize = '33px';
    //else if (len > 7) this.#elemResult.style.fontSize = '36px';
    else this.#elemResult.style.fontSize = '';
  }

  #setNumDig(value) {
    this.#numTyped = value.toString();
    if (this.#numTyped === '') this.#numTyped = '0';
    this.#adjustFontSize();
    this.#showDisplay(this.#numTyped.replace('.', ','));
  }

  #enabledSetNumber() {
    return (this.#numTyped.length < 20);
  }

  resetAllData() {
    this.#block = false;
    this.#applyClassError(false);
    if (!SysUtils.isNullObject(this.#elemResult))
      this.#elemResult.style.fontSize = '';
    this.#setNumDig('');
  }

  numberPressed(key) {
    if (this.#block) this.resetAllData();

    const k = key.toString().replace(',', '.');
    if (k === '.' && SysUtils.existsDecimalSeparator(this.#numTyped)) return true;

    if (this.#enabledSetNumber()) {
      if (this.#numTyped === '0' && k !== '.')
        this.#setNumDig(k);
      else
        this.#setNumDig(this.#numTyped + k);
    }
    return true;
  }

  backSpacePressed() {
    if (this.#block) return;
    const value = this.#numTyped;
    let x = 1;
    if (value.length === 2 && value.substring(0, 1) === '-') x = 2;
    this.#setNumDig(value.substring(0, value.length - x));
  }

  changeToNegative() {
    this.#setNumDig(SysUtils.numberToNegative(this.#numTyped));
  }

  get typedValue() {
    return parseFloat(this.#numTyped.replace(',', '.'));
  }

  onUpdate(block, isEqual, existsError, result, msg) {
    this.#block = block;

    if (existsError) {
      this.#applyClassError(true);
      this.#showDisplay(msg);
    } else {
      this.#applyClassError(false);
      this.#showDisplayCalc(msg);
      if (isEqual || block) this.#setNumDig(result);
    }
  }
}
