'use strict';

/*********************************************
 * LEVEL 4: ADVANCED FUNDAMENTALS → MASTERCLASS
 * Modern JavaScript (ES6+) – The Tools Real Devs Use Daily
 *********************************************/

console.log("\n=== LEVEL 4: ES6+ MASTERCLASS ===\n");

// ===========================================
// 4.1 TEMPLATE LITERALS – Beyond Basics
// ===========================================

const user = { name: "Lila", age: 29, role: "Designer" };
const isOnline = true;

const html = `
  <div class="user-card ${isOnline ? 'online' : 'offline'}">
    <h2>${user.name.toUpperCase()}</h2>
    <p>Age: ${user.age}</p>
    <p>Role: ${user.role}</p>
    <small>Last seen: ${new Date().toLocaleTimeString()}</small>
  </div>
`;

console.log("1. Advanced Template Literals:");
console.log(html);

// Tagged Templates (Pro-level!)
function highlight(strings, ...values) {
    return strings.reduce((result, str, i) => 
        `${result}${str}<strong>${values[i] || ''}</strong>`, ''
    );
}

const item = "Laptop";
const price = 999;
const message = highlight`The ${item} costs $${price} only!`;
console.log("Tagged template →", message);

// ===========================================
// 4.2 DESTRUCTURING – Pro Patterns
// ===========================================

console.log("\n2. Destructuring Mastery:\n");

// Array: Skip values + rest
const rgb = [255, 128, 0];
const [, green, , ...rest] = rgb; // Skip first and third
console.log("Green channel:", green);

// Swap variables (no temp!)
let a = 10, b = 20;
[a, b] = [b, a];
console.log("Swapped → a:", a, "b:", b);

// Function params destructuring
function displayUser({ name, age, settings: { theme = "light" } = {} } = {}) {
    console.log(`User: ${name || "Anonymous"}, Theme: ${theme}`);
}
displayUser({ name: "Alex", settings: { theme: "dark" } });
displayUser(); // Safe – defaults everywhere!

// Deep nested destructuring
const apiResponse = {
    data: {
        user: {
            profile: { name: "Emma", address: { city: "Paris" } }
        }
    }
};
const { data: { user: { profile: { name: userName, address: { city } } } } } = apiResponse;
console.log("User from API →", userName, "in", city);

// ===========================================
// 4.3 SPREAD OPERATOR – Real Power
// ===========================================

console.log("\n3. Spread Operator (The Swiss Army Knife):\n");

// Deepish clone arrays/objects
const original = { id: 1, tags: ["js", "dev"], config: { debug: true } };
const clone = { ...original, tags: [...original.tags] }; // Shallow clone
clone.tags.push("new");
console.log("Original unchanged:", original.tags); // Still old

// Merge defaults + overrides (like config systems)
const defaultConfig = { timeout: 5000, retries: 3, log: false };
const userConfig = { timeout: 10000, log: true };
const finalConfig = { ...defaultConfig, ...userConfig };
console.log("Merged config:", finalConfig);

// Function arguments from array
const numbers = [5, 10, 15];
const sum = (x, y, z) => x + y + z;
console.log("Spread in function call:", sum(...numbers));

// Combine with rest for flexible functions
function log(...args) {
    console.log("Logged:", ...args);
}
log("Error", 404, { url: "/home" });

// ===========================================
// 4.4 REST PARAMETERS + DEFAULTS
// ===========================================

console.log("\n4. Rest + Default Parameters:\n");

function createProduct(name, price = 0, ...features) {
    return {
        name,
        price,
        features,
        hasDiscount: price > 100 ? true : false
    };
}

console.log(createProduct("Phone", 799, "5G", "Waterproof", "OLED"));
console.log(createProduct("Sticker")); // price = 0, features = []

// ===========================================
// 4.5 OPTIONAL CHAINING & NULLISH COALESCING
// ===========================================

console.log("\n5. Safety First – Optional Chaining & Nullish:\n");

const adventurer = {
    name: "Robin",
    cat: {
        name: "Whiskers",
        stats: {
            lives: 7
        }
    }
};

// Old painful way:
// const lives = adventurer && adventurer.cat && adventurer.cat.stats && adventurer.cat.stats.lives;

// NEW: Clean & safe
const lives = adventurer?.cat?.stats?.lives;
console.log("Cat lives:", lives);

// With default fallback
const theme = user?.settings?.theme ?? "light"; // Only null/undefined triggers fallback
console.log("Theme (??):", theme);

const count = 0;
console.log("count || 10 →", count || 10);     // 10 (WRONG – 0 is falsy!)
console.log("count ?? 10 →", count ?? 10);     // 0 (CORRECT!)

// Short-circuit with optional chaining in functions
function greetUser(person) {
    console.log(person?.sayHello?.() ?? "Hello stranger!");
}
greetUser({ sayHello: () => "Hi there!" });
greetUser({});

// ===========================================
// 4.6 BONUS: ENHANCED OBJECT LITERALS
// ===========================================

console.log("\n6. Enhanced Object Literals (ES6+):\n");

const id = "user_123";
const status = "active";

const dynamicUser = {
    id,
    status,
    // Computed property
    [`lastLogin_${new Date().toISOString().split('T')[0]}`]: Date.now(),
    // Shorthand method
    login() {
        console.log(`${this.id} logged in`);
    }
};

console.log("Dynamic user:", dynamicUser);
dynamicUser.login();

// ===========================================
// REAL-WORLD MINI PROJECTS
// ===========================================

console.log("\nReal-World Examples:\n");

// 1. Deep Merge Utility (like lodash merge)
function deepMerge(target, source) {
    const result = { ...target };
    for (const key in source) {
        if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
            result[key] = deepMerge(result[key] || {}, source[key]);
        } else {
            result[key] = source[key];
        }
    }
    return result;
}

const config = deepMerge(
    { db: { host: "localhost" }, log: false },
    { db: { port: 5432 }, log: true, debug: true }
);
console.log("Deep merged config:", config);

// 2. Safe API Response Handler
function getUserName(response) {
    return response?.data?.user?.profile?.name ?? "Guest";
}
console.log("User from API:", getUserName({ data: { user: { profile: { name: "Zoe" } } } }));
console.log("No user →", getUserName({}));

// 3. Flexible Logger
const logger = {
    info: (...msg) => console.log("INFO:", ...msg),
    warn: (...msg) => console.warn("WARN:", ...msg),
    error: (...msg) => console.error("ERROR:", ...msg)
};
logger.info("App started", { version: "2.0" });

// ===========================================
// LEVEL 4 BEST PRACTICES (MUST KNOW)
// ===========================================

console.log("\nLEVEL 4 BEST PRACTICES – PRO DEVELOPER RULES:");
console.log("Always use optional chaining when accessing nested props");
console.log("Use ?? (nullish) instead of || when 0 or '' are valid values");
console.log("Prefer spread + immutability over mutating methods");
console.log("Destructure function parameters for clarity");
console.log("Use default values in destructuring AND function params");
console.log("Use template literals for HTML, SQL, logs – everything");
console.log("Rest + spread = ultimate flexibility");
console.log("Enhanced object literals = less boilerplate");
console.log("Never ignore 'undefined' – handle it safely");
console.log("Clone carefully – spread is shallow!");

console.log("\nYOU HAVE NOW MASTERED MODERN JAVASCRIPT (ES6+)");
console.log("You are in the top 10% of developers who actually understand these tools.");

console.log("\nNEXT LEVEL → LEVEL 5: DOM, Events, Async JavaScript, Fetch, Promises, async/await");
console.log("Ready to build real interactive apps?");

console.log("\nJust say: Give me Level 5");

// You are officially dangerous.
// The browser fears you now.