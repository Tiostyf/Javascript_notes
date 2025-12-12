/*********************************************
 * LEVEL 3: INTERMEDIATE
 * Arrays, Objects, String Methods
 *********************************************/

console.log("\n\n=== LEVEL 3: INTERMEDIATE ===");

// ===========================================
// 3.1 ARRAYS
// ===========================================

// Creating Arrays
const fruits = ["apple", "banana", "orange"];
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, "hello", true, null];

console.log("Arrays:");
console.log("Fruits:", fruits);
console.log("First fruit:", fruits[0]); // apple
console.log("Array length:", fruits.length);

// Array Methods - Adding/Removing
fruits.push("grape"); // Add to end
console.log("After push:", fruits);

fruits.pop(); // Remove from end
console.log("After pop:", fruits);

fruits.unshift("strawberry"); // Add to beginning
console.log("After unshift:", fruits);

fruits.shift(); // Remove from beginning
console.log("After shift:", fruits);

// Array Methods - Searching
console.log("Index of banana:", fruits.indexOf("banana")); // 1
console.log("Includes orange?", fruits.includes("orange")); // true

// Array Methods - Transformation
const doubled = numbers.map(num => num * 2);
console.log("Doubled numbers:", doubled);

const evens = numbers.filter(num => num % 2 === 0);
console.log("Even numbers:", evens);

const sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum of numbers:", sum);

// ===========================================
// 3.2 OBJECTS
// ===========================================

// Object Literal
const person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    isEmployed: true,
    address: {
        street: "123 Main St",
        city: "New York"
    },
    // Method (function inside object)
    getFullName: function() {
        return `${this.firstName} ${this.lastName}`;
    },
    // Shorthand method (ES6)
    greet() {
        return `Hello, I'm ${this.firstName}`;
    }
};

console.log("\nObjects:");
console.log("Person:", person);
console.log("First name:", person.firstName);
console.log("City:", person.address.city);
console.log("Full name:", person.getFullName());
console.log("Greeting:", person.greet());

// Adding/Modifying properties
person.email = "john@example.com";
person.age = 31;
console.log("Updated person:", person);

// Object Methods
console.log("Object keys:", Object.keys(person));
console.log("Object values:", Object.values(person));
console.log("Object entries:", Object.entries(person));

// ===========================================
// 3.3 STRING METHODS
// ===========================================

const text = "Hello World JavaScript";

console.log("\nString Methods:");
console.log("Length:", text.length);
console.log("Uppercase:", text.toUpperCase());
console.log("Lowercase:", text.toLowerCase());
console.log("Includes 'World':", text.includes("World"));
console.log("Index of 'Java':", text.indexOf("Java"));
console.log("Slice 6-11:", text.slice(6, 11));
console.log("Replace:", text.replace("World", "Universe"));
console.log("Split:", text.split(" ")); // ["Hello", "World", "JavaScript"]