/*********************************************
 * LEVEL 2: FUNDAMENTALS
 * Control Flow, Loops, Functions Basics
 *********************************************/

console.log("\n\n=== LEVEL 2: FUNDAMENTALS ===");

// ===========================================
// 2.1 IF-ELSE STATEMENTS
// ===========================================

const score = 85;

// Basic if-else
if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B"); // This runs
} else if (score >= 70) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}

// Ternary Operator (Short if-else)
const status = score >= 60 ? "Pass" : "Fail";
console.log("Status:", status);

// ===========================================
// 2.2 SWITCH STATEMENT
// ===========================================

const day = 3;
let dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday"; // This runs
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    default:
        dayName = "Weekend";
}

console.log("Day:", dayName);

// ===========================================
// 2.3 LOOPS
// ===========================================

console.log("\nLoops:");

// For Loop
console.log("For Loop:");
for (let i = 1; i <= 3; i++) {
    console.log("Count:", i);
}

// While Loop
console.log("\nWhile Loop:");
let count = 1;
while (count <= 3) {
    console.log("Count:", count);
    count++;
}

// Do-While Loop (runs at least once)
console.log("\nDo-While Loop:");
let num = 1;
do {
    console.log("Number:", num);
    num++;
} while (num <= 3);

// ===========================================
// 2.4 BASIC FUNCTIONS
// ===========================================

// Function Declaration
function greet(name) {
    return `Hello, ${name}!`;
}

// Function Expression
const greet2 = function(name) {
    return `Hi, ${name}!`;
};

// Arrow Function (ES6)
const greet3 = (name) => `Hey, ${name}!`;

console.log("\nFunctions:");
console.log(greet("John"));
console.log(greet2("Jane"));
console.log(greet3("Bob"));

// Function with multiple parameters
function calculate(a, b, operation) {
    switch (operation) {
        case "add":
            return a + b;
        case "subtract":
            return a - b;
        case "multiply":
            return a * b;
        case "divide":
            return a / b;
        default:
            return "Invalid operation";
    }
}

console.log("Calculate 5 + 3:", calculate(5, 3, "add"));