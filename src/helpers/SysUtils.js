class SysUtils {

  static isNullObject(object) {
    return (object === null || object === undefined);
  }

  static isEmptyString(str) {
    return (this.isNullObject(str) || str === '');
  }

  static existsDecimalSeparator(num) {
    return num.indexOf('.') !== -1;
  }

  static isDecimalSeparator(key) {
    return (key === 46 || key === 44);
  }

  static numberToNegative(num) {
    const n = parseFloat(num);
    return n !== 0 ? -n : n;
  }

  static addClassesElements(elem, classesList) {
    if (!this.isNullObject(elem)) {
      classesList.forEach(value => {
        if (!this.isEmptyString(value)) elem.classList.add(value);
      });
    }
  }

  static removeClassesElements(elem, classesList) {
    if (!this.isNullObject(elem)) {
      classesList.forEach(value => {
        if (!this.isEmptyString(value)) elem.classList.remove(value);
      });
    }
  }
}
