
/*
========================================
JAVASCRIPT DATA TYPES
========================================

A data type tells us what kind of value
a variable stores.

JavaScript is dynamically typed.
We do not need to specify the data type
when declaring a variable.
*/


// ========================================
// CONCEPT 1: STRING
// ========================================

// String stores text.
// We can use double quotes, single quotes
// or backticks.

let studentName = "Rithu";
let collegeName = 'VSB Engineering College';
let course = `JavaScript`;

console.log(studentName);
console.log(collegeName);
console.log(course);


// ========================================
// CONCEPT 2: NUMBER
// ========================================

// Number stores integers and decimal values.
// JavaScript uses the Number type for both.

let age = 20;
let cgpa = 8.45;
let temperature = -5;

console.log(age);
console.log(cgpa);
console.log(temperature);


// ========================================
// CONCEPT 3: BOOLEAN
// ========================================

// Boolean stores only two values:
// true or false.

let isStudent = true;
let isGraduated = false;

console.log(isStudent);
console.log(isGraduated);


// ========================================
// CONCEPT 4: UNDEFINED
// ========================================

// A variable declared without a value
// has the value undefined.

let result;

console.log(result);


// ========================================
// CONCEPT 5: NULL
// ========================================

// null represents an intentional absence
// of a value.

let selectedCourse = null;

console.log(selectedCourse);


// ========================================
// CONCEPT 6: BIGINT
// ========================================

// BigInt stores very large integer values.
// Add the letter n at the end of the number.

let largeNumber = 12345678901234567890n;

console.log(largeNumber);


// ========================================
// CONCEPT 7: SYMBOL
// ========================================

// Symbol creates a unique value.
// It is commonly used as a unique object key.

let id = Symbol("studentID");

console.log(id);


// ========================================
// CONCEPT 8: OBJECT
// ========================================

// Object stores data in key-value pairs.

let student = {
    name: "Rithu",
    age: 20,
    department: "IT"
};

console.log(student);


// ========================================
// CONCEPT 9: ARRAY
// ========================================

// Array stores multiple values in one variable.
// Array is a special type of object.

let subjects = ["Java", "SQL", "JavaScript"];

console.log(subjects);


// ========================================
// CONCEPT 10: FUNCTION
// ========================================

// A function is a reusable block of code.
// Functions are also values in JavaScript.

function greet() {
    console.log("Welcome to JavaScript");
}

greet();


// ========================================
// CONCEPT 11: typeof OPERATOR
// ========================================

// typeof tells us the type of a value.

console.log(typeof studentName);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof result);
console.log(typeof selectedCourse);
console.log(typeof largeNumber);
console.log(typeof id);
console.log(typeof student);
console.log(typeof subjects);
console.log(typeof greet);


// ========================================
// SPECIAL typeof CASES
// ========================================

// typeof null returns "object".
// This is a historical JavaScript behavior.

console.log(typeof null);

// Arrays also return "object".
console.log(typeof []);

// Functions return "function".
console.log(typeof function () {});
