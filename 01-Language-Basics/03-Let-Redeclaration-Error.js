
// CONCEPT: let redeclaration
// let allows reassignment but does not allow redeclaration
// in the same scope.

// First declaration
let age = 20;

// Reassignment: This is allowed.
age = 21;

console.log(age);

// Redeclaration: This causes a SyntaxError.
// Uncomment the next line to test the error.

// let age = 22;
