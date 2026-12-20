
/*
==================================================
TOPIC: HOISTING IN JAVASCRIPT
==================================================

What is Hoisting?
Hoisting is JavaScript's behaviour of processing
declarations before executing the code.

Important Concepts:
1. var declarations are hoisted and initialized with undefined.
2. let and const declarations are hoisted but remain
   in the Temporal Dead Zone until initialization.
3. Function declarations are fully hoisted.
4. Function expressions are not fully hoisted.
5. A function expression must be assigned before calling it.

==================================================
1. VAR HOISTING
==================================================
*/

console.log(a);

var a = 100;

console.log(a);

/*
Expected Output:
undefined
100

Variable Tracking:
a -> undefined initially
a -> 100 after assignment

The same variable a changes from undefined to 100.
*/


/*
==================================================
2. LET HOISTING
==================================================
*/

// console.log(b); // ReferenceError: Cannot access before initialization

let b = 200;

console.log(b);

/*
Expected Output:
200

Variable Tracking:
b -> uninitialized before declaration
b -> 200 after initialization

The first console.log is commented because it causes ReferenceError.
*/


/*
==================================================
3. CONST HOISTING
==================================================
*/

// console.log(c); // ReferenceError: Cannot access before initialization

const c = 300;

console.log(c);

/*
Expected Output:
300

Variable Tracking:
c -> uninitialized before declaration
c -> 300 after initialization

Note:
const variables cannot be reassigned.
*/


/*
==================================================
4. FUNCTION DECLARATION HOISTING
==================================================
*/

welcome();

function welcome() {
    console.log("Welcome to JavaScript!");
}

/*
Expected Output:
Welcome to JavaScript!

Explanation:
Function declarations are fully hoisted.
Therefore, we can call the function before its declaration.
*/


/*
==================================================
5. FUNCTION EXPRESSION USING VAR
==================================================
*/

// greet(); // TypeError: greet is not a function

var greet = function() {
    console.log("Hello from Function Expression!");
};

greet();

/*
Expected Output:
Hello from Function Expression!

Variable Tracking:
greet -> undefined initially
greet -> function after assignment

Calling greet before assignment causes TypeError.
*/


/*
==================================================
6. FUNCTION EXPRESSION USING LET
==================================================
*/

// sayHello(); // ReferenceError: Cannot access before initialization

let sayHello = function() {
    console.log("Hello using let!");
};

sayHello();

/*
Expected Output:
Hello using let!

Variable Tracking:
sayHello -> uninitialized before declaration
sayHello -> function after assignment

Calling sayHello before initialization causes ReferenceError.
*/


/*
==================================================
7. COMBINED HOISTING EXAMPLE
==================================================
*/

console.log(number);

var number = 10;

function display() {

    // Local variable shadows the global number
    var number = 20;

    console.log(number);
}

display();

console.log(number);

/*
Expected Output:
undefined
20
10

Variable Tracking:
Global number -> undefined initially, then 10.
Local number  -> 20.

Important:
The local number is a separate variable.
It does not change the global number.
*/


/*
==================================================
END OF HOISTING PRACTICE
==================================================
*/
