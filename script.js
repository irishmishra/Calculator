let current  = '0';
let operator = null;
let prev     = null;
let justCalc = false;

const resultEl = document.getElementById('result');
const exprEl   = document.getElementById('expr');

function updateDisplay(val) {
  const s = String(val);
  resultEl.textContent = s.length > 12 ? parseFloat(val).toExponential(3) : s;
}

function inputNum(n) {
  if (justCalc) { current = n; justCalc = false; }
  else current = current === '0' ? n : current + n;
  updateDisplay(current);
}

function inputDot() {
  if (justCalc) { current = '0.'; justCalc = false; }
  else if (!current.includes('.')) current += '.';
  updateDisplay(current);
}

function inputOp(op) {
  if (operator && !justCalc) {
    prev = String(operate(parseFloat(prev), parseFloat(current), operator));
  } else {
    prev = current;
  }
  operator = op;
  justCalc = true;
  const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' }[op];
  exprEl.textContent = `${prev} ${sym}`;
  updateDisplay(prev);
}

function operate(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? 'Error' : a / b;
  }
}

function calculate() {
  if (!operator || prev === null) return;
  const a = parseFloat(prev);
  const b = parseFloat(current);
  const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' }[operator];
  exprEl.textContent = `${prev} ${sym} ${current} =`;
  const res = operate(a, b, operator);
  current  = String(typeof res === 'number' ? parseFloat(res.toFixed(10)) : res);
  operator = null;
  prev     = null;
  justCalc = true;
  updateDisplay(current);
}

function clearAll() {
  current = '0';
  operator = null;
  prev = null;
  justCalc = false;
  exprEl.textContent = '';
  updateDisplay('0');
}

function toggleSign() {
  current = String(parseFloat(current) * -1);
  updateDisplay(current);
}

function percent() {
  current = String(parseFloat(current) / 100);
  updateDisplay(current);
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') inputNum(e.key);
  else if (e.key === '.') inputDot();
  else if (e.key === '+') inputOp('+');
  else if (e.key === '-') inputOp('-');
  else if (e.key === '*') inputOp('*');
  else if (e.key === '/') { e.preventDefault(); inputOp('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    if (!justCalc) {
      current = current.length > 1 ? current.slice(0, -1) : '0';
      updateDisplay(current);
    }
  }
});
