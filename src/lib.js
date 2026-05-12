let calcController = null;

function executeKey(e) {
  calcController?.executeKey(e);
  return true;
}

document.onkeypress = (e) => executeKey(e);

document.onkeydown = (e) => {
  if (e.keyCode === 8 || e.keyCode === 27 || e.keyCode === 120)
    return executeKey(e);
  return true;
};

document.onclick = (event) => {
  if (!calcController) return;
  const button = event.target;
  if (button.type === 'button') {
    const raw = button.id.replace('btn', '');
    if (raw !== '') {
      const id = parseInt(raw);
      document.dispatchEvent(new KeyboardEvent('keypress', {
        key: String.fromCharCode(id),
        keyCode: id,
        code: 'onclick'
      }));
    }
  }
};

window.addEventListener('DOMContentLoaded', () => {
  const displayResult = document.getElementById('idValue');
  const displayCalc = document.getElementById('idValue2');
  calcController = new CalculatorController(displayResult, displayCalc);
});
