'use strict'; // ← BEST PRACTICE: Always use strict mode to catch common mistakes

/*********************************************
 * LEVEL 1: ABSOLUTE BEGINNER (Enhanced Edition)
 * Modern JavaScript Best Practices + Error Handling
 *********************************************/

console.log("=== LEVEL 1: BEGINNER (Best Practices + Error Handling) ===\n");

// ===========================================
// 1.1 VARIABLES - Best Practices
// ===========================================

// BAD: var has function scope + hoisting issues → Avoid completely
// var oldWay = "Avoid me";

// GOOD: Use 'const' by default (immutable binding)
const APP_NAME = "My Learning App";
const MAX_LOGIN_ATTEMPTS = 5;

// GOOD: Use 'let' only when reassignment is needed
let score = 0;
score += 10; // Now score = 10

console.log("Variables Demo:");
console.log("App:", APP_NAME);
console.log("Current Score:", score);

// Trying to reassign const → Throws TypeError
try {
    APP_NAME = "Hacked!";
} catch (error) {
    console.error("Cannot reassign const! →", error.name + ":", error.message);
    // Output: TypeError: Assignment to constant variable.
}

// ===========================================
// 1.2 DATA TYPES - With Real Examples & typeof
// ===========================================

const userName = "Alice";                   // String
const userAge = 28;                         // Number
const balance = 199.99;                     // Number (float)
const isPremium = true;                     // Boolean
const isLoggedIn = false;                   // Boolean
let pendingRequest = undefined;             // undefined (not assigned)
const noData = null;                        // null (intentional absence)
const hugeNumber = 9007199254740999n;       // BigInt
const uniqueKey = Symbol("user_session");   // Symbol

console.log("\nData Types Deep Dive:");
console.table({
    Value: { userName, userAge, balance, isPremium, pendingRequest, noData, hugeNumber },
    Type: {
        userName: typeof userName,
        userAge: typeof userAge,
        balance: typeof balance,
        isPremium: typeof isPremium,
        pendingRequest: typeof pendingRequest,
        noData: typeof noData,        // Note: typeof null === "object" → Known JS bug!
        hugeNumber: typeof hugeNumber,
        uniqueKey: typeof uniqueKey
    }
});

// Special Note about typeof null
if (typeof noData === "object" && noData === null) {
    console.log("→ typeof null === 'object' is a historical bug in JavaScript!");
}

// ===========================================
// 1.3 TYPE CONVERSION - Safe & Unsafe Ways
// ===========================================

console.log("\nType Conversion (Safe Practices):");

// Safe explicit conversion
const input = "42";
const safeNumber = Number(input);           // → 42
const safeNumber2 = parseInt(input, 10);    // → 42 (base 10 explicit → BEST PRACTICE)
const safeFloat = parseFloat("3.14");       // → 3.14

// Dangerous: Unary plus can hide bugs
const risky = +"abc"; // → NaN (silent failure!)

console.log("Safe conversions:", { safeNumber, safeNumber2, safeFloat });

// Always check for NaN after conversion!
function safeStringToNumber(str) {
    const num = parseFloat(str);
    if (isNaN(num)) {
        throw new Error(`Invalid number: "${str}" cannot be converted to a valid number`);
    }
    return num;
}

try {
    console.log("Converted safely:", safeStringToNumber("123.45")); // → 123.45
    safeStringToNumber("not a number"); // → throws
} catch (error) {
    console.error("Conversion failed →", error.message);
}

// Boolean conversion rules (falsy values)
const falsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];
const truthyValues = ["hello", 42, {}, [], true];

console.log("Falsy values → false:", falsyValues.map(Boolean));
console.log("Truthy values → true:", truthyValues.map(Boolean));

// ===========================================
// 1.4 BASIC OPERATORS + Remainder & Exponentiation
// ===========================================

const x = 10;
const y = 3;

console.log("\nArithmetic Operators:");
console.log(`${x} + ${y} =`, x + y);        // 13
console.log(`${x} - ${y} =`, x - y);        // 7
console.log(`${x} * ${y} =`, x * y);        // 30
console.log(`${x} / ${y} =`, x / y);        // 3.333...
console.log(`${x} % ${y} =`, x % y);        // 1 → Remainder (very useful!)
console.log(`${x} ** ${y} =`, x ** y);      // 1000 → Exponentiation (10^3)

// Practical use of remainder (%)
function isEven(num) {
    return num % 2 === 0;
}

console.log("Is 2024 even?", isEven(2024)); // true
console.log("Is 2025 even?", isEven(2025)); // false

// Division by zero → Infinity or NaN
try {
    console.log("10 / 0 =", 10 / 0);        // Infinity
    console.log("0 / 0 =", 0 / 0);          // NaN
} catch (e) {
    // Actually doesn't throw — JS returns Infinity/NaN
    console.log("Division by zero handled gracefully in JS (returns Infinity or NaN)");
}

// ===========================================
// Comparison Operators - Strict vs Loose
// ===========================================

console.log("\nComparison Operators (Always use === and !==):");

console.log("10 == '10'  →", 10 == '10');   // true  → loose (type coercion) → AVOID
console.log("10 === '10' →", 10 === '10');  // false → strict (recommended)

console.log("null == undefined →", null == undefined);  // true (special case)
console.log("null === undefined →", null === undefined); // false → use === always!

// Best Practice: Always use strict equality
function strictCompare(a, b) {
    if (a === b) {
        return "Values are strictly equal";
    } else {
        return `Not equal. Types: ${typeof a} vs ${typeof b}`;
    }
}

console.log(strictCompare(100, "100")); // Not equal

// ===========================================
// Logical Operators & Short-Circuiting
// ===========================================

console.log("\nLogical Operators:");

console.log("true && false →", true && false);     // false
console.log("true || false →", true || false);     // true
console.log("!true →", !true);                     // false

// Short-circuiting (very powerful!)
const userInput = "";
const displayName = userInput || "Guest"; // If userInput is falsy → use "Guest"
console.log("Welcome,", displayName);

// && can be used for conditional execution
isLoggedIn && console.log("User is logged in!");

// Final Best Practices Summary
console.log("\nBEST PRACTICES SUMMARY:");
console.log("✔ Use 'const' by default, 'let' only when reassigning");
console.log("✔ Always use strict equality (=== and !==)");
console.log("✔ Enable 'use strict' at the top");
console.log("✔ Handle type conversion safely with parseInt/parseFloat + isNaN check");
console.log("✔ Use template literals (`${var}`) instead of concatenation");
console.log("✔ Avoid var completely");
console.log("✔ Use try/catch when experimenting with risky operations");

console.log("\nYou're ready for Level 2 → Functions & Control Flow!");