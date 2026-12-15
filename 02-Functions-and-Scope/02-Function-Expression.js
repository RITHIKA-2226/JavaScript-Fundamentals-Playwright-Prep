// ==========================================
// FUNCTION EXPRESSIONS
// ==========================================

// Example 1: Function expression without parameters

const displayMessage = function() {
    console.log("Learning Function Expressions!");
};

displayMessage();


// Example 2: Function expression with parameters

const greet = function(name) {
    console.log("Hello, " + name);
};

greet("Rithika");


// Example 3: Function expression with multiple parameters

const addNumbers = function(a, b) {
    return a + b;
};

let result = addNumbers(10, 20);

console.log("Addition:", result);


// Example 4: Function expression for multiplication

const multiply = function(a, b) {
    return a * b;
};

console.log("Multiplication:", multiply(5, 4));