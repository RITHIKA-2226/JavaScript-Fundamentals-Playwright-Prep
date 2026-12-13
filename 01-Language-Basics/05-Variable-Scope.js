
// ==========================================
// JAVASCRIPT VARIABLE SCOPE
// ==========================================

// CONCEPT 1: var has function scope, not block scope.
// Therefore, a var variable declared inside an if block
// can be accessed outside that block.

if (true) {
    var city = "Karur";
}

console.log(city);


// CONCEPT 2: let has block scope.
// A let variable declared inside a block cannot be
// accessed outside that block.

if (true) {
    let language = "JavaScript";
    console.log(language);
}

// The following line causes a ReferenceError.
// Uncomment it to test.
// console.log(language);


// CONCEPT 3: const also has block scope.
// A const variable declared inside a block cannot be
// accessed outside that block.

if (true) {
    const tool = "Playwright";
    console.log(tool);
}

// The following line causes a ReferenceError.
// Uncomment it to test.
// console.log(tool);
