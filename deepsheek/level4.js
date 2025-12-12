/*********************************************
 * LEVEL 4: ADVANCED FUNDAMENTALS
 * ES6+ Features, Destructuring, Spread, Rest
 *********************************************/

console.log("\n\n=== LEVEL 4: ADVANCED FUNDAMENTALS ===");

// ===========================================
// 4.1 TEMPLATE LITERALS
// ===========================================

const userName = "Alice";
const userAge = 28;

// Multi-line strings with interpolation
const bio = `
  Name: ${userName}
  Age: ${userAge}
  Status: ${userAge >= 18 ? "Adult" : "Minor"}
  Next year: ${userAge + 1} years old
`;

console.log("Template Literals:");
console.log(bio);

// ===========================================
// 4.2 DESTRUCTURING
// ===========================================

// Array Destructuring
const colors = ["red", "green", "blue", "yellow"];
const [firstColor, secondColor, ...restColors] = colors;
console.log("\nArray Destructuring:");
console.log("First:", firstColor); // red
console.log("Second:", secondColor); // green
console.log("Rest:", restColors); // ["blue", "yellow"]

// Object Destructuring
const employee = {
    empName: "Bob",
    empAge: 35,
    empDepartment: "IT",
    empSalary: 50000
};

const { empName: name2, empAge: age2, ...empDetails } = employee;
console.log("\nObject Destructuring:");
console.log("Name:", name2); // Bob
console.log("Age:", age2); // 35
console.log("Details:", empDetails);

// ===========================================
// 4.3 SPREAD OPERATOR
// ===========================================

// Arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log("\nSpread Operator - Arrays:");
console.log("Combined:", combined);

// Objects
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const merged = { ...obj1, ...obj2, e: 5 };
console.log("Spread Operator - Objects:");
console.log("Merged:", merged);

// ===========================================
// 4.4 REST PARAMETERS
// ===========================================

function sumAll(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log("\nRest Parameters:");
console.log("Sum 1,2,3:", sumAll(1, 2, 3)); // 6
console.log("Sum 1,2,3,4,5:", sumAll(1, 2, 3, 4, 5)); // 15

// ===========================================
// 4.5 DEFAULT PARAMETERS
// ===========================================

function createUser(name = "Guest", age = 18) {
    return { name, age };
}

console.log("\nDefault Parameters:");
console.log("User 1:", createUser("John", 25));
console.log("User 2:", createUser()); // Uses defaults

// ===========================================
// 4.6 OPTIONAL CHAINING & NULLISH COALESCING
// ===========================================

const user = {
    profile: {
        name: "Charlie",
        settings: {
            theme: "dark"
        }
    }
};

console.log("\nOptional Chaining:");
console.log("Theme:", user?.profile?.settings?.theme); // dark
console.log("Invalid path:", user?.profile?.address?.city); // undefined (no error)

const count = 0;
console.log("\nNullish Coalescing:");
console.log("Count || 10:", count || 10); // 10 (0 is falsy)
console.log("Count ?? 10:", count ?? 10); // 0 (only null/undefined)