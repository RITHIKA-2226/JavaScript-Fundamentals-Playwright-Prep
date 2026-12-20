
/*
Topic: Global Scope in JavaScript

Explanation:
1. A variable declared outside a function has global scope.
2. Global variables can be accessed inside functions.
3. Both let and var variables declared outside a function
   can be accessed inside that function.
*/

// Declaring a global variable
let a = 100;

// Accessing the global variable outside the function
console.log(a);

// Function to demonstrate global scope
function fun() {
    // Accessing the global variable inside the function
    console.log(a);
}

// Calling the function
fun();

/*
Expected Output:
100
100
*/
