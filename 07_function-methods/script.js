
// Get input values
function getNumbers() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    return [a, b];
}

// Display Result
function showResult(value) {
    document.getElementById("result").innerHTML =
        "Result: " + value;
}

// Addition Function
function add() {
    let [a, b] = getNumbers();
    showResult(a + b);
}

// Subtraction Function
function subtract() {
    let [a, b] = getNumbers();
    showResult(a - b);
}

// Multiplication Function
function multiply() {
    let [a, b] = getNumbers();
    showResult(a * b);
}

// Division Function
function divide() {
    let [a, b] = getNumbers();

    if (b === 0) {
        showResult("Cannot divide by zero!");
    } else {
        showResult(a / b);
    }
}

// Square Function
function square() {
    let [a] = getNumbers();
    showResult(a * a);
}

// Factorial Function
function factorial() {
    let [a] = getNumbers();

    if (!Number.isInteger(a) || a < 0) {
        showResult("Enter a non-negative integer!");
        return;
    }

    let result = 1;

    for (let i = 1; i <= a; i++) {
        result = result * i;
    }

    showResult(result);
}
