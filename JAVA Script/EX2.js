
// Addition Function
function addition(a, b) {
    return a + b;
}

// Subtraction Function
function subtraction(a, b) {
    return a - b;
}

// Multiplication Function
function multiplication(a, b) {
    return a * b;
}

// Division Function
function division(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

// Main Program
let num1 = 20;
let num2 = 10;

console.log("Addition:", addition(num1, num2));
console.log("Subtraction:", subtraction(num1, num2));
console.log("Multiplication:", multiplication(num1, num2));
console.log("Division:", division(num1, num2));
