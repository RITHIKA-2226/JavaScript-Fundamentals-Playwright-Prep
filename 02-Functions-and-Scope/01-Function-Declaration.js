// ==========================================
// FUNCTION DECLARATION
// ==========================================

// Example 1: Function without parameters

function displayWelcome() {
    console.log("Welcome to JavaScript Functions!");
}

displayWelcome();


// Example 2: Function with one parameter

function greetStudent(name) {
    console.log("Hello, " + name);
}

greetStudent("Rithika");


// Example 3: Function with two parameters

function multiply(a, b) {
    let result = a * b;
    console.log("Multiplication:", result);
}

multiply(5, 4);


// Example 4: Function with return statement

function calculateTotal(price, quantity) {
    let total = price * quantity;
    return total;
}

let bill = calculateTotal(100, 3);

console.log("Total bill:", bill);