function add(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

function subtract(firstNumber, secondNumber) {
  return firstNumber - secondNumber;
}

function multiply(firstNumber, secondNumber) {
  return firstNumber * secondNumber;
}

function divide(firstNumber, secondNumber) {
  return firstNumber / secondNumber;
}

// A calculation is always a number, an operator and another number. For example 3 + 5.
// The numbers are kept as strings while they are typed, because typing a digit
// means adding a character to the end, not doing maths.
let firstNumber = "";
let operator = null;
let secondNumber = "";

// True straight after equals. The next digit then starts a new calculation
// instead of being added to the end of the result.
let resultShown = false;

// operate picks the matching maths function for an operator.
function operate(operator, firstNumber, secondNumber) {
  switch (operator) {
    case "+":
      return add(firstNumber, secondNumber);
    case "-":
      return subtract(firstNumber, secondNumber);
    case "*":
      return multiply(firstNumber, secondNumber);
    case "/":
      return divide(firstNumber, secondNumber);
    default:
      return null;
  }
}

const MAX_DIGITS = 12;
const MAX_DECIMALS = 6;
const EXPONENT_DECIMALS = 5;
const DIVIDE_BY_ZERO_MESSAGE = "Dividing by zero? Nice try.";

// The symbols shown on screen for each operator.
const OPERATOR_SYMBOLS = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

const display = document.querySelector("#display");
const expression = document.querySelector("#expression");
const digitButtons = document.querySelectorAll("[data-digit]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const equalsButton = document.querySelector("#equals");
const clearButton = document.querySelector("#clear");
const decimalButton = document.querySelector("#decimal");
const backspaceButton = document.querySelector("#backspace");

// Typing a digit adds a character to the end of the number string.
// A lone 0 is replaced so the number never starts with extra zeros,
// and the length is capped so the number cannot run off the display.
function appendDigit(currentNumber, digit) {
  if (currentNumber === "0") return digit;
  if (currentNumber.length >= MAX_DIGITS) return currentNumber;
  return currentNumber + digit;
}

// Before an operator is chosen the digits belong to the first number.
// After that they belong to the second.
function inputDigit(digit) {
  if (resultShown) {
    firstNumber = "";
    resultShown = false;
  }

  if (operator === null) {
    firstNumber = appendDigit(firstNumber, digit);
  } else {
    secondNumber = appendDigit(secondNumber, digit);
  }
  updateDisplay();
}

// A number can hold one decimal point. A point typed first becomes 0. so the number stays readable.
function appendDecimal(currentNumber) {
  if (currentNumber.includes(".")) return currentNumber;
  return currentNumber === "" ? "0." : currentNumber + ".";
}

function inputDecimal() {
  if (resultShown) {
    firstNumber = "";
    resultShown = false;
  }

  if (operator === null) {
    firstNumber = appendDecimal(firstNumber);
  } else {
    secondNumber = appendDecimal(secondNumber);
  }
  updateDisplay();
}

// Backspace removes the last character of the number being typed.
// A finished result is not something the user typed, so it is left alone.
function backspace() {
  if (resultShown) return;

  if (operator === null) {
    firstNumber = firstNumber.slice(0, -1);
  } else {
    secondNumber = secondNumber.slice(0, -1);
  }
  updateDisplay();
}

// Only one pair of numbers is ever evaluated at a time.
// If a full pair is already waiting, it is worked out first and the result
// becomes the first number of the next calculation. So 12 + 7 - 1 runs as 19 - 1.
// With no second number yet, a new operator only replaces the old one.
function chooseOperator(newOperator) {
  if (firstNumber === "") {
    firstNumber = "0";
  }
  // A number left ending in a point, like 5. is tidied to 5 before it moves up to the expression line.
  if (firstNumber.endsWith(".")) {
    firstNumber = firstNumber.slice(0, -1);
  }
  if (operator !== null && secondNumber !== "") {
    const hasResult = evaluate();
    if (!hasResult) return;
  }
  // Choosing an operator after a result keeps the result as the first number.
  resultShown = false;
  operator = newOperator;
  updateDisplay();
}

// Keeps a result short enough for the display.
// The more digits sit in front of the decimal point, the fewer decimals are kept.
// toFixed rounds to that many decimals and Number() then drops any trailing zeros.
// A number too big for the display switches to exponent form, like 1.5e+20.
function formatResult(result) {
  if (Math.abs(result) >= 10 ** MAX_DIGITS) {
    return result.toExponential(EXPONENT_DECIMALS);
  }

  const integerDigits = String(Math.trunc(Math.abs(result))).length;
  const decimals = Math.min(MAX_DECIMALS, MAX_DIGITS - integerDigits);
  return String(Number(result.toFixed(decimals)));
}

// The result becomes the new first number, ready for the next calculation.
// Returns true when a result was produced and false when the calculation was refused.
function evaluate() {
  if (operator === "/" && Number(secondNumber) === 0) {
    showDivideByZero();
    return false;
  }

  const result = operate(operator, Number(firstNumber), Number(secondNumber));
  firstNumber = formatResult(result);
  operator = null;
  secondNumber = "";
  updateDisplay();
  return true;
}

// JavaScript does not crash on a divide by zero. It quietly returns Infinity,
// which would then poison every calculation after it. So the calculator refuses,
// wipes its state and shows a message until the next button press.
function showDivideByZero() {
  clearAll();
  display.textContent = DIVIDE_BY_ZERO_MESSAGE;
  display.classList.add("message");
}

// Equals only does something when there is a full calculation waiting.
// Pressing it early, with a number missing or no operator chosen, is ignored.
function pressEquals() {
  if (operator === null || secondNumber === "") return;
  const hasResult = evaluate();
  if (!hasResult) return;
  resultShown = true;
  // Refresh again now that the flag is set, so the point button is live for the next number.
  updateDisplay();
}

function clearAll() {
  firstNumber = "";
  operator = null;
  secondNumber = "";
  resultShown = false;
  updateDisplay();
}

// The big line shows the number being typed. The small line above it shows
// the first number and the operator once an operator has been chosen.
function updateDisplay() {
  display.classList.remove("message");
  const currentNumber = secondNumber !== "" ? secondNumber : firstNumber;
  display.textContent = currentNumber === "" ? "0" : currentNumber;
  expression.textContent =
    operator === null ? "" : `${firstNumber} ${OPERATOR_SYMBOLS[operator]}`;

  // The point button switches off while the number being typed already has one.
  // After a result it stays on, because the next press starts a new number.
  const numberBeingTyped = operator === null ? firstNumber : secondNumber;
  decimalButton.disabled = !resultShown && numberBeingTyped.includes(".");
}

digitButtons.forEach((button) => {
  button.addEventListener("click", () => inputDigit(button.dataset.digit));
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => chooseOperator(button.dataset.operator));
});

equalsButton.addEventListener("click", pressEquals);
clearButton.addEventListener("click", clearAll);
decimalButton.addEventListener("click", inputDecimal);
backspaceButton.addEventListener("click", backspace);

// Keyboard support. Each key is matched to the same function its button calls.
const DIGIT_KEYS = "0123456789";

document.addEventListener("keydown", (event) => {
  // Leave browser shortcuts like Cmd + R and Ctrl + 1 alone.
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  const key = event.key;

  if (key.length === 1 && DIGIT_KEYS.includes(key)) {
    inputDigit(key);
  } else if (key in OPERATOR_SYMBOLS) {
    chooseOperator(key);
  } else if (key === "." || key === ",") {
    // The number pad types a comma as the decimal key on South African keyboard layouts.
    inputDecimal();
  } else if (key === "Enter" || key === "=") {
    pressEquals();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearAll();
  } else {
    return;
  }

  // Stops the key from doing its normal job as well. Without this, Enter would also
  // click whichever button was last clicked with the mouse, and / opens quick find in Firefox.
  event.preventDefault();
});
