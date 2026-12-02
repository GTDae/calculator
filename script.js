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

const display = document.querySelector("#display");
const digitButtons = document.querySelectorAll("[data-digit]");

// Typing a digit adds a character to the end of the number string.
// A lone 0 is replaced so the number never starts with extra zeros,
// and the length is capped so the number cannot run off the display.
function appendDigit(currentNumber, digit) {
  if (currentNumber === "0") return digit;
  if (currentNumber.length >= MAX_DIGITS) return currentNumber;
  return currentNumber + digit;
}

function inputDigit(digit) {
  firstNumber = appendDigit(firstNumber, digit);
  updateDisplay();
}

function updateDisplay() {
  display.textContent = firstNumber === "" ? "0" : firstNumber;
}

digitButtons.forEach((button) => {
  button.addEventListener("click", () => inputDigit(button.dataset.digit));
});
