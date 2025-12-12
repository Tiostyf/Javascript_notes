'use strict'; // Always use strict mode!

/*********************************************
 * LEVEL 3: INTERMEDIATE → PRO
 * Arrays • Objects • Strings • Modern JS Power Tools
 *********************************************/

console.log("\n=== LEVEL 3: INTERMEDIATE → PRO ===\n");

// ===========================================
// 3.1 ARRAYS – From Basics to Mastery
// ===========================================

const fruits = ["apple", "banana", "orange", "mango"];
const scores = [85, 92, 78, 96, 88, 91];
const mixed = [1, "hello", true, null, { name: "test" }];

console.log("1. Arrays Deep Dive:\n");

// Access & Modify
console.log("Fruits:", fruits);
console.log("First:", fruits[0], "| Last:", fruits[fruits.length - 1]);
console.log("Length:", fruits.length);

// Mutating Methods
fruits.push("grape");        // Add end
fruits.unshift("kiwi");     // Add start
console.log("After push/unshift:", fruits);

fruits.pop();                // Remove end
fruits.shift();              // Remove start
console.log("After pop/shift:", fruits);

// Non-mutating (preferred in modern JS)
const withLemon = [...fruits, "lemon"];     // Spread + add
const withoutFirst = fruits.slice(1);       // Copy without first
console.log("With lemon (non-mutating):", withLemon);

// Searching
console.log("Has banana?", fruits.includes("banana"));
console.log("Position of mango:", fruits.indexOf("mango"));
console.log("First failing score (<80):", scores.find(s => s < 80));     // 78
console.log("Any score > 95?", scores.some(s => s > 95));               // true
console.log("All passed (≥60)?", scores.every(s => s >= 60));           // true

// Transformation Power Tools
const doubled = scores.map(n => n * 2);
const passing = scores.filter(n => n >= 70);
const total = scores.reduce((sum, n) => sum + n, 0);
const average = total / scores.length;

console.log("Doubled:", doubled);
console.log("Passing (≥70):", passing);
console.log("Total:", total, "| Average:", average.toFixed(1));

// Sorting (mutates original!)
const sortedAsc = [...scores].sort((a, b) => a - b);   // Ascending
const sortedDesc = [...scores].sort((a, b) => b - a);  // Descending
console.log("Sorted Asc:", sortedAsc);
console.log("Sorted Desc:", sortedDesc);

// Chaining (Real-world magic!)
const topPassingStudents = scores
    .filter(s => s >= 70)
    .sort((a, b) => b - a)
    .slice(0, 3);

console.log("Top 3 passing scores:", topPassingStudents);

// ===========================================
// 3.2 OBJECTS – Modern Syntax & Best Practices
// ===========================================

console.log("\n2. Objects – Pro Level:\n");

// Object literal enhancements (ES6+)
const firstName = "Sara";
const age = 28;
const role = "developer";

const user = {
    firstName,
    age,
    role,
    active: true,
    // Computed property keys
    [`id-${Math.floor(Math.random() * 1000)}`]: true,
    // Shorthand method
    greet() {
        return `Hi, I'm ${this.firstName}, a ${this.role}!`;
    },
    // Method using arrow? → Avoid! Loses 'this' binding
    // badArrow: () => console.log(this.firstName) // → undefined!
};

console.log("Modern user object:", user);
console.log(user.greet());

// Destructuring (Extract values easily)
const { firstName: name, age: userAge, role: job = "student" } = user;
console.log("Destructured → Name:", name, "Age:", userAge, "Job:", job);

// Nested destructuring
const company = {
    name: "TechCorp",
    location: { city: "Berlin", country: "Germany" },
    employees: ["Anna", "Tom"]
};
const { location: { city, country }, employees: [firstEmployee] } = company;
console.log("City:", city, "| First employee:", firstEmployee);

// Spread & Rest with objects
const updatedUser = { ...user, age: 29, verified: true };
const { age: currentAge, ...userWithoutAge } = updatedUser;

console.log("Updated user (spread):", updatedUser);
console.log("User without age (rest):", userWithoutAge);

// Object methods
console.log("Keys:", Object.keys(user));
console.log("Values:", Object.values(user));
console.log("Entries:", Object.entries(user));

// Deep clone with JSON (for simple objects)
const clone = JSON.parse(JSON.stringify(company));
clone.employees.push("New");
console.log("Original unchanged:", company.employees);

// Better: structuredClone() in modern environments
// const deepClone = structuredClone(company);

// ===========================================
// 3.3 STRING METHODS + Advanced Tricks
// ===========================================

const message = "  Welcome to JavaScript World!  ";
const email = "USER@example.com";
const sentence = "The quick brown fox jumps over the lazy dog";

console.log("\n3. Strings Mastery:\n");

console.log("Original:", message);
console.log("Trimmed:", message.trim());
console.log("Upper:", message.toUpperCase().trim());
console.log("Lower:", email.toLowerCase());
console.log("Starts with 'Wel'?", message.trim().startsWith("Wel"));
console.log("Ends with '!'?", message.trim().endsWith("!"));
console.log("Includes 'Java'?", message.includes("Java"));

// Index & slicing
console.log("Position of 'Script':", message.indexOf("Script"));
console.log("Substring (8,18):", message.substring(8, 18));
console.log("Slice (8,18):", message.slice(8, 18));
console.log("Slice last 6 chars:", message.slice(-6));

// Replace & ReplaceAll
console.log("Replace 'World':", message.replace("World", "Universe"));
console.log("Replace all spaces:", "hello world js".replaceAll(" ", "-"));

// Split + Join (Powerful combo!)
const words = sentence.split(" ");
console.log("Split into words:", words);
console.log("Join with dash:", words.join("-"));
console.log("Reverse sentence:", sentence.split(" ").reverse().join(" "));

// Template with padding
const namePadded = "Alice".padStart(10, "*").padEnd(15, "*");
console.log("Padded name:", namePadded);

// ===========================================
// REAL-WORLD MINI PROJECTS
// ===========================================

console.log("\nMini Projects:\n");

// 1. Todo List Array Manager
const todos = [
    { id: 1, task: "Learn JS", done: true },
    { id: 2, task: "Build project", done: false },
    { id: 3, task: "Deploy app", done: false }
];

const completed = todos.filter(t => t.done).map(t => t.task);
const addTodo = (task) => [...todos, { id: Date.now(), task, done: false }];

console.log("Completed tasks:", completed);
console.log("After adding new:", addTodo("Review code"));

// 2. User Formatter with Destructuring + Template
function formatUser({ firstName, age, role = "user", location = {} }) {
    const city = location.city || "Unknown";
    return `${firstName} (${age}) - ${role} from ${city}`;
}

console.log(formatUser({ firstName: "Tom", age: 35, role: "admin", location: { city: "London" } }));

// 3. Search Filter (like in apps)
const searchTerm = "app";
const filteredFruits = fruits.filter(f => f.toLowerCase().includes(searchTerm.toLowerCase()));
console.log(`Search "${searchTerm}":`, filteredFruits);

// ===========================================
// BEST PRACTICES SUMMARY – LEVEL 3
// ===========================================

console.log("\nLEVEL 3 BEST PRACTICES (GOLDEN RULES):");
console.log("Prefer const + spread for non-mutating operations");
console.log("Use destructuring to extract values cleanly");
console.log("Chain map/filter/reduce for powerful data processing");
console.log("Use find() instead of filter()[0]");
console.log("Always trim() user input strings");
console.log("Use template literals, never + concatenation");
console.log("Use default values in destructuring");
console.log("Spread > push/unshift for immutability");
console.log("Object.entries() + for...of for looping objects");
console.log("Never mutate parameters — return new objects/arrays");

console.log("\nCONGRATULATIONS! YOU ARE NOW INTERMEDIATE+");
console.log("You know what 90% of developers still get wrong!");
console.log("Next → LEVEL 4: DOM Manipulation, Events, Async JavaScript (Promises, async/await)");

// Ready when you are! Just say: "Give me Level 4"