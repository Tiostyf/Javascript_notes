/*********************************************
 * LEVEL 1: ABSOLUTE BEGINNER
 * Basic Syntax, Variables, Data Types
 *********************************************/

console.log("=== LEVEL 1: BEGINNER ===");

// ===========================================
// 1.1 VARIABLES
// ===========================================

// var - Old way (avoid)
var oldWay = "Not recommended";

// let - Can be changed (use for variables that change)
let changeable = "I can change";
changeable = "Changed!";

// const - Cannot be changed (use by default)
const constantValue = "I cannot change";
// constantValue = "Error!"; // This will give error

console.log("Variables:", changeable, constantValue);

// ===========================================
// 1.2 DATA TYPES
// ===========================================

// String (Text)
const name = "John";
const greeting = 'Hello';
const template = `Hello ${name}`; // Template literal

// Number (Integer or Decimal)
const age = 25;
const price = 99.99;
const negative = -42;

// Boolean (true/false)
const isStudent = true;
const isWorking = false;

// Undefined (Declared but no value)
let undefinedVar;
console.log("Undefined:", undefinedVar); // undefined

// Null (Intentionally empty)
const empty = null;

// BigInt (Very large numbers)
const bigNumber = 123456789012345678901234567890n;

// Symbol (Unique identifier)
const uniqueId = Symbol("id");

console.log("Data Types:", {
    string: typeof name,
    number: typeof age,
    boolean: typeof isStudent,
    undefined: typeof undefinedVar,
    null: typeof empty,
    bigint: typeof bigNumber,
    symbol: typeof uniqueId
});

// ===========================================
// 1.3 TYPE CONVERSION
// ===========================================

// String to Number
const stringNum = "123";
const convertedNum = Number(stringNum); // 123
const quickConvert = +"456"; // 456

// Number to String
const num = 789;
const stringFromNum = String(num); // "789"
const quickString = num.toString(); // "789"

// Boolean conversion
const truthy = Boolean("Hello"); // true
const falsy = Boolean(""); // false
const zeroIsFalsy = Boolean(0); // false

console.log("Type Conversion:", convertedNum, stringFromNum, truthy);

// ===========================================
// 1.4 BASIC OPERATORS
// ===========================================

const a = 10, b = 3;

// Arithmetic
console.log("Arithmetic:");
console.log("a + b =", a + b); // 13
console.log("a - b =", a - b); // 7
console.log("a * b =", a * b); // 30
console.log("a / b =", a / b); // 3.333
console.log("a % b =", a % b); // 1 (remainder)
console.log("a ** b =", a ** b); // 1000 (10^3)

// Comparison
console.log("\nComparison:");
console.log("a > b:", a > b); // true
console.log("a < b:", a < b); // false
console.log("a === 10:", a === 10); // true (strict)
console.log("a == '10':", a == '10'); // true (loose - avoid!)
console.log("a !== b:", a !== b); // true

// Logical
console.log("\nLogical:");
console.log("true && false:", true && false); // false (AND)
console.log("true || false:", true || false); // true (OR)
console.log("!true:", !true); // false (NOT)