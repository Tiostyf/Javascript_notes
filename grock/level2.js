'use strict'; // ← BEST PRACTICE #1: Always use strict mode!

/*********************************************
 * LEVEL 2: FUNDAMENTALS (Complete Professional Edition)
 * Control Flow • Loops • Functions + Modern Essentials
 *********************************************/

console.log("\n=== LEVEL 2: FUNDAMENTALS (Complete & Pro) ===\n");

// ===========================================
// 2.1 CONDITIONAL STATEMENTS (Enhanced)
// ===========================================

const score = 85;
const attendance = 92;
const hasExtraCredit = true;

console.log("1. Conditional Statements (Real-world example):\n");

// Complex condition with logical operators
if (score >= 90) {
    console.log("Grade: A+");
} else if (score >= 80 && attendance >= 90) {
    console.log("Grade: B+ (Great attendance!)");
} else if (score >= 80 || hasExtraCredit) {
    console.log("Grade: B ← This runs (score 85 ≥ 80)"); // ← Executes
} else if (score >= 70) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}

// Ternary Operator (Perfect for simple conditions)
const result = score >= 60 ? "Pass" : "Fail";
const bonus = hasExtraCredit ? "+10 points" : "No bonus";
console.log("Result:", result, "| Bonus:", bonus);

// Nested ternary (avoid in real code – hard to read!)
const mood = score >= 90 ? "Excellent" : score >= 80 ? "Good" : "Need work";
console.log("Mood:", mood);

// Better: Use early returns in functions (see below)

// ===========================================
// 2.2 SWITCH STATEMENT (Safe & Modern Usage)
// ===========================================

const day = 6;
let dayName = "";

console.log("\n2. Switch Statement:");

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        console.log("TGIF!");
        break;
    case 6:
    case 7:
        dayName = "Weekend!";
        break;
    default:
        dayName = "Invalid day number";
        console.warn("Warning: Day should be 1–7");
}

console.log("Today is:", dayName);

// Modern alternative (often better than switch)
const DAY_NAMES = {
    1: "Monday", 2: "Tuesday", 3: "Wednesday",
    4: "Thursday", 5: "Friday", 6: "Saturday", 7: "Sunday"
};
const modernDayName = DAY_NAMES[day] || "Unknown";
console.log("Modern lookup →", modernDayName);

// ===========================================
// 2.3 LOOPS (All Types + Control Flow)
// ===========================================

console.log("\n3. Loops Mastery:\n");

// For Loop + continue + break
console.log("For Loop with control:");
for (let i = 1; i <= 10; i++) {
    if (i === 3) {
        console.log("→ Skipping 3 (continue)");
        continue; // Skip this iteration
    }
    if (i === 8) {
        console.log("→ Stopping at 8 (break)");
        break;    // Exit loop completely
    }
    console.log("Count:", i);
}

// While Loop
console.log("\nWhile Loop (Countdown):");
let seconds = 5;
while (seconds > 0) {
    console.log(`${seconds}...`);
    seconds--;
}
console.log("Liftoff!");

// Do-While (runs at least once)
console.log("\nDo-While (always runs once):");
let answer;
do {
    answer = "no"; // Simulating user input
    console.log("Do you want to quit? →", answer);
} while (answer === "yes");
console.log("Loop ended.\n");

// For...of (arrays & strings)
const colors = ["Red", "Green", "Blue"];
console.log("For...of loop (arrays):");
for (const color of colors) {
    console.log("→", color);
}

// For...in (object keys – use carefully!)
const user = { name: "Sara", age: 28, role: "admin" };
console.log("For...in loop (objects):");
for (const key in user) {
    console.log(`${key}: ${user[key]}`);
}

// ===========================================
// 2.4 FUNCTIONS (All Types + Pro Features)
// ===========================================

console.log("\n4. Functions – From Basic to Pro:\n");

// 1. Function Declaration (hoisted)
function greet(name = "Friend") { // ← Default parameter (ES6)
    return `Hello, ${name}!`;
}

// 2. Function Expression
const greetFormal = function(name = "Sir/Madam") {
    return `Greetings, ${name}.`;
};

// 3. Arrow Functions (ES6+) – concise & no own 'this'
const greetCasual = (name = "dude") => `Yo, ${name}!`;
const square = x => x * x; // Single param → no parentheses
const add = (a, b = 0) => a + b; // Default value

console.log(greet("Alice"));
console.log(greet()); // → Hello, Friend!
console.log(greetFormal());
console.log(greetCasual("Bob"));
console.log("5² =", square(5));
console.log("10 + 5 =", add(10, 5));

// Rest Parameters (collect remaining args)
function logMessage(message, ...values) {
    console.log(message);
    console.log("Values:", values);
}
logMessage("User data:", "John", 30, true);

// Returning objects easily
const createUser = (name, age) => ({ name, age, active: true });
console.log("New user:", createUser("Mike", 25));

// Early return + Guard Clauses (BEST PRACTICE)
function divide(a, b) {
    if (b === 0) {
        console.error("Cannot divide by zero!");
        return null; // ← Early return
    }
    if (typeof a !== "number" || typeof b !== "number") {
        console.error("Both arguments must be numbers");
        return null;
    }
    return a / b;
}

console.log("10 / 2 =", divide(10, 2));
console.log("10 / 0 =", divide(10, 0));

// ===========================================
// EXTRA: Real-World Mini Projects
// ===========================================

console.log("\nMini Challenges:\n");

// 1. FizzBuzz (Classic Interview Question)
function fizzBuzz(n) {
    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) console.log("FizzBuzz");
        else if (i % 3 === 0) console.log("Fizz");
        else if (i % 5 === 0) console.log("Buzz");
        else console.log(i);
    }
}
console.log("FizzBuzz 1→15:");
fizzBuzz(15);

// 2. Simple Password Checker
function checkPassword(pwd) {
    if (!pwd) return "No password entered";
    if (pwd.length < 6) return "Too short (min 6 chars)";
    if (pwd === "123456") return "Too common!";
    return "Password accepted!";
}
console.log("Check 'abc123':", checkPassword("abc123"));
console.log("Check 'secret99':", checkPassword("secret99"));

// ===========================================
// BEST PRACTICES SUMMARY
// ===========================================

console.log("\nLEVEL 2 BEST PRACTICES (Memorize These!):");
console.log("Use 'const' for values that don't change");
console.log("Use 'let' only when reassignment is needed");
console.log("Never use 'var'");
console.log("Always use strict equality (===) and (!==)");
console.log("Use default parameters instead of '||'");
console.log("Use arrow functions for short callbacks");
console.log("Use early returns to avoid deep nesting");
console.log("Use 'break' and 'continue' to control loops");
console.log("Use template literals (`${}`) over + concatenation");
console.log("Use object/array lookup instead of long switch when possible");
console.log("Always handle errors (even in learning!)");

console.log("\nCONGRATULATIONS! You’ve completed LEVEL 2 like a PRO!");
console.log("Next → LEVEL 3: Arrays, Objects, Destructuring, Spread, map/filter/reduce & DOM");