class Calculator {
  constructor() {
    this.result = document.getElementById("result");
    this.expr = document.getElementById("expr");
    this.current = "0";
    this.prev = null;
    this.op = null;
  }

  press(val) {
    if (!isNaN(val) || val === ".") {
      this.current = this.current === "0" ? val : this.current + val;
    } else if (["+", "-", "*", "/"].includes(val)) {
      this.prev = this.current;
      this.op = val;
      this.current = "0";
      this.expr.textContent = `${this.prev} ${val}`;
    } else if (val === "=") {
      const a = parseFloat(this.prev),
        b = parseFloat(this.current);
      this.current = String(eval(`${a} ${this.op} ${b}`));
      this.expr.textContent = "";
      this.op = null;
    } else if (val === "AC") {
      this.current = "0";
      this.prev = null;
      this.op = null;
      this.expr.textContent = "";
    }
    this.result.textContent = this.current;
  }
}

const calc = new Calculator();
