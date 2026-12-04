# Calculator

The Odin Project, Foundations, [Calculator](https://www.theodinproject.com/lessons/foundations-calculator) project.

![The calculator](docs/screenshot.jpg)

An on-screen calculator built with HTML, CSS and JavaScript. No `eval()` anywhere. The maths runs through small functions written for this project.

Live: [gtdae.github.io/calculator](https://gtdae.github.io/calculator/)

## What it does

- Adds, subtracts, multiplies and divides.
- Works on one pair of numbers at a time, like a pocket calculator. `12 + 7 - 1` works out `12 + 7` when the second operator is pressed and then carries on as `19 - 1`. There is no operator precedence.
- Rounds long results so they fit the display. Very large results switch to exponent form.
- Refuses to divide by zero and says so.
- Decimal point, backspace and full keyboard support.

## Keyboard

| Key | Does |
| --- | --- |
| `0` to `9` | Digits |
| `+` `-` `*` `/` | Operators |
| `.` or `,` | Decimal point |
| `Enter` or `=` | Equals |
| `Backspace` | Remove the last digit |
| `Escape` | Clear everything |

## How it was built

The whole calculator runs on three variables. `firstNumber`, `operator` and `secondNumber`. The numbers are kept as strings while they are typed, because typing a digit means adding a character to the end. They only become real numbers at the moment `operate` is called.

One extra flag, `resultShown`, records that equals was just pressed. That is how the calculator knows a digit should start a new sum, while an operator should carry the result forward.

The commit history follows the lesson step by step. Commit G is the first working version and still has the bugs the lesson warns about. Each commit after it fixes one of them, so the history shows every bug next to its fix.

Layout is flexbox only. The wide buttons start from a width equal to the gap they cover, which keeps them lined up with the columns above.
