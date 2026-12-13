
// ==========================================
// JAVASCRIPT HOISTING
// ==========================================

// CONCEPT 1: var hoisting
// var declarations are hoisted and initialized with undefined.
// Therefore, accessing the variable before its assignment
// returns undefined.

console.log(a);

var a = 10;

console.log(a);


// CONCEPT 2: let hoisting
// let declarations are hoisted but remain in the
// Temporal Dead Zone (TDZ) until initialization.
// Accessing the variable before initialization causes
// a ReferenceError.

// Uncomment these lines separately to test.

// console.log(b);
// let b = 20;


// CONCEPT 3: const hoisting
// const declarations also remain in the TDZ until initialization.
// Accessing them before initialization causes a ReferenceError.

// Uncomment these lines separately to test.

// console.log(c);
// const c = 30;
