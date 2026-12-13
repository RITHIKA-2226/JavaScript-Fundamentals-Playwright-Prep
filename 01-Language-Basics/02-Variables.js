
// ==========================================
// JAVASCRIPT VARIABLES
// ==========================================

// CONCEPT 1: Variable declaration and initialization
// Declaration means creating a variable.
// Initialization means assigning a value for the first time.

// let is used when the value may change later.
let name = "Rithu";
let college = "VSB";
let dept = "IT";
let cgpa = 8.45;

console.log(name);
console.log(college);
console.log(dept);
console.log(cgpa);


// CONCEPT 2: const variables
// const is used when we do not want to reassign the variable.
// A const variable must be initialized when declared.

const country = "India";
const courseName = "Playwright Automation";
const graduationYear = 2027;

console.log(country);
console.log(courseName);
console.log(graduationYear);


// CONCEPT 3: Declaration and initialization separately
// A let variable can be declared first and initialized later.

let marks;
console.log(marks); // undefined

marks = 80;
console.log(marks);

marks = 90;
console.log(marks);


// CONCEPT 4: var declaration and reassignment
// var allows reassignment and redeclaration in the same scope.

var a = 10;
a = 20; // Reassignment
var a = 30; // Redeclaration

console.log(a);


// CONCEPT 5: let reassignment
// let allows reassignment.
// It does not allow redeclaration in the same scope.

let b = 10;
b = 20;

console.log(b);


// CONCEPT 6: const and objects
// A const object cannot be reassigned to a different object.
// However, its existing properties can be modified.

const student = {
    name: "Rithu",
    age: 20,
    dept: "IT"
};

student.age = 22;

console.log(student.name);
console.log(student.age);
console.log(student.dept);
