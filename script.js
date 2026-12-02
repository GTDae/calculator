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
