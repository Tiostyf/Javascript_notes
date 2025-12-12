/*********************************************
 * LEVEL 8: MODERN JAVASCRIPT
 * Modules, Web APIs, Modern Features
 *********************************************/

console.log("\n\n=== LEVEL 8: MODERN JAVASCRIPT ===");

// ===========================================
// 8.1 MODULES EXAMPLE
// ===========================================

// This would be in separate files in real project

// math.js (exporting module)
const mathModule = (function() {
    const PI = 3.14159;
    
    const add = (a, b) => a + b;
    const multiply = (a, b) => a * b;
    const circleArea = (radius) => PI * radius * radius;
    
    // Export specific functions
    return { add, multiply, circleArea, PI };
})();

// app.js (importing module)
console.log("Module Usage:");
console.log("5 + 3 =", mathModule.add(5, 3));
console.log("5 * 3 =", mathModule.multiply(5, 3));
console.log("Circle area (r=5):", mathModule.circleArea(5));

// ===========================================
// 8.2 WEB STORAGE API
// ===========================================

class StorageManager {
    constructor() {
        this.storage = localStorage; // or sessionStorage
    }
    
    setItem(key, value) {
        try {
            const serialized = JSON.stringify(value);
            this.storage.setItem(key, serialized);
            console.log(`Saved ${key}:`, value);
        } catch (error) {
            console.error("Storage error:", error);
        }
    }
    
    getItem(key) {
        try {
            const item = this.storage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error("Retrieval error:", error);
            return null;
        }
    }
    
    removeItem(key) {
        this.storage.removeItem(key);
        console.log(`Removed ${key}`);
    }
    
    clear() {
        this.storage.clear();
        console.log("Storage cleared");
    }
}

console.log("\nWeb Storage API:");
const storage = new StorageManager();

// Test storage (comment out in browser to avoid clearing)
// storage.setItem("user", { name: "John", age: 30 });
// console.log("Retrieved user:", storage.getItem("user"));
// storage.removeItem("user");

// ===========================================
// 8.3 FETCH API & JSON HANDLING
// ===========================================

async function fetchExample() {
    console.log("\nFetch API Example:");
    
    // Mock fetch for demonstration
    const mockFetch = (url) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                if (url.includes("users")) {
                    resolve({
                        ok: true,
                        json: () => Promise.resolve([
                            { id: 1, name: "John", email: "john@example.com" },
                            { id: 2, name: "Jane", email: "jane@example.com" }
                        ])
                    });
                } else {
                    resolve({
                        ok: false,
                        status: 404,
                        json: () => Promise.resolve({ error: "Not found" })
                    });
                }
            }, 300);
        });
    };
    
    try {
        // GET request
        const response = await mockFetch("https://api.example.com/users");
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("Fetched data:", data);
        
        // POST request example
        const postResponse = await mockFetch("https://api.example.com/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: "New User" })
        });
        
        console.log("POST successful:", postResponse.ok);
        
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

fetchExample();

// ===========================================
// 8.4 MODERN FEATURES
// ===========================================

// Optional Chaining with Methods
const userProfile = {
    user: {
        getName() {
            return "John Doe";
        }
    }
};

console.log("\nOptional Chaining with Methods:");
console.log("User name:", userProfile.user?.getName?.());

// Nullish Coalescing Assignment
let config = { timeout: null };
config.timeout ??= 5000; // Only assigns if null/undefined
console.log("Config timeout:", config.timeout);

// Logical Assignment
let isLoggedIn = false;
isLoggedIn ||= true; // Assigns if falsy
console.log("Is logged in:", isLoggedIn);

// Private Class Fields (#)
class BankAccount {
    #balance = 0; // Private field
    
    constructor(initialBalance) {
        this.#balance = initialBalance;
    }
    
    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
        }
    }
    
    getBalance() {
        return this.#balance;
    }
    
    // Private method
    #validateAmount(amount) {
        return amount > 0;
    }
}

const account = new BankAccount(1000);
account.deposit(500);
console.log("Bank account balance:", account.getBalance());
// console.log(account.#balance); // Error - private field

// ===========================================
// 8.5 GENERATORS & ITERATORS
// ===========================================

function* numberGenerator() {
    let num = 1;
    while (true) {
        yield num;
        num++;
    }
}

console.log("\nGenerators:");
const gen = numberGenerator();
console.log("First 3 numbers:");
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3

// Fibonacci Generator
function* fibonacci() {
    let [prev, curr] = [0, 1];
    while (true) {
        yield curr;
        [prev, curr] = [curr, prev + curr];
    }
}

const fib = fibonacci();
console.log("\nFibonacci sequence:");
for (let i = 0; i < 5; i++) {
    console.log(fib.next().value);
}