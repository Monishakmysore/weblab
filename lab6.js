"use strict";

const firstInput = document.getElementById("a");
const secondInput = document.getElementById("b");
const result = document.getElementById("result");

// One entry per button: its name, whether it needs the second number,
// how to write the sum, a check that can refuse it, and the work itself.
// A ninth operation is one more entry; calculate() does not change.
const OPERATIONS = {
  sum:        { name: "Sum",         two: true,  text: (a, b) => `${a} + ${b}`, run: (a, b) => a + b },
  difference: { name: "Difference",  two: true,  text: (a, b) => `${a} - ${b}`, run: (a, b) => a - b },
  product:    { name: "Product",     two: true,  text: (a, b) => `${a} × ${b}`, run: (a, b) => a * b },
  quotient:   { name: "Quotient",    two: true,  text: (a, b) => `${a} ÷ ${b}`, run: (a, b) => a / b,
                refuse: (a, b) => (b === 0 ? "Cannot divide by zero." : "") },
  remainder:  { name: "Remainder",   two: true,  text: (a, b) => `${a} % ${b}`, run: (a, b) => a % b,
                refuse: (a, b) => (b === 0 ? "Cannot find a remainder when dividing by zero." : "") },
  power:      { name: "Power",       two: true,  text: (a, b) => `${a} ^ ${b}`, run: (a, b) => a ** b },
  sqrt:       { name: "Square root", two: false, text: (a) => `√${a}`,          run: (a) => Math.sqrt(a),
                refuse: (a) => (a < 0 ? "Cannot find the square root of a negative number." : "") },
  square:     { name: "Square",      two: false, text: (a) => `${a}²`,          run: (a) => a * a },
};

// Read one box. The browser's number box gives "" both when it is empty
// and when it holds something that is not a number; validity.badInput
// tells the two apart.
function readNumber(input, which) {
  if (input.validity.badInput) {
    return { error: `The ${which} number is not a valid number.` };
  }
  const text = input.value.trim();
  if (text === "") {
    return { error: `Please enter the ${which} number.` };
  }
  const value = Number(text);
  if (!Number.isFinite(value)) {
    return { error: `The ${which} number is too large.` };
  }
  return { value };
}

// 0.1 + 0.2 is 0.30000000000000004 in binary floating point. Twelve
// significant digits hide that without hiding any real digit of an answer.
function tidy(n) {
  return Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(12)));
}

function show(message, isError) {
  result.textContent = message;
  result.classList.toggle("error", isError);
}

function calculate(key) {
  const op = OPERATIONS[key];

  const first = readNumber(firstInput, "first");
  if (first.error) {
    show(first.error, true);
    return;
  }
  let second = { value: undefined };
  if (op.two) {
    second = readNumber(secondInput, "second");
    if (second.error) {
      show(second.error, true);
      return;
    }
  }

  const a = first.value;
  const b = second.value;
  const problem = op.refuse ? op.refuse(a, b) : "";
  if (problem) {
    show(problem, true);
    return;
  }

  const answer = op.run(a, b);
  if (!Number.isFinite(answer)) {
    show("The answer is too large to show.", true);
    return;
  }
  show(`${op.name}: ${op.text(a, b)} = ${tidy(answer)}`, false);
}

for (const button of document.querySelectorAll("button[data-op]")) {
  button.addEventListener("click", () => calculate(button.dataset.op));
}