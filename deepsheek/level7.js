/*********************************************
 * LEVEL 7: EXPERT
 * Closures, This Binding, Advanced Patterns
 *********************************************/

console.log("\n\n=== LEVEL 7: EXPERT ===");

// ===========================================
// 7.1 CLOSURES
// ===========================================

function createCounter() {
    let count = 0; // Private variable
    
    return {
        increment: function() {
            count++;
            return count;
        },
        decrement: function() {
            count--;
            return count;
        },
        getCount: function() {
            return count;
        },
        reset: function() {
            count = 0;
            return count;
        }
    };
}

console.log("Closures - Counter:");
const counter = createCounter();
console.log("Initial:", counter.getCount()); // 0
console.log("Increment:", counter.increment()); // 1
console.log("Increment:", counter.increment()); // 2
console.log("Decrement:", counter.decrement()); // 1
console.log("Final count:", counter.getCount()); // 1

// Module Pattern
const calculator = (function() {
    let memory = 0;
    
    const add = (a, b) => a + b;
    const subtract = (a, b) => a - b;
    const multiply = (a, b) => a * b;
    const divide = (a, b) => a / b;
    
    const store = (value) => memory = value;
    const recall = () => memory;
    const clear = () => memory = 0;
    
    return { add, subtract, multiply, divide, store, recall, clear };
})();

console.log("\nModule Pattern - Calculator:");
console.log("5 + 3 =", calculator.add(5, 3));
calculator.store(100);
console.log("Memory:", calculator.recall());
calculator.clear();
console.log("Cleared memory:", calculator.recall());

// ===========================================
// 7.2 THIS KEYWORD
// ===========================================

console.log("\n'this' Keyword:");

// Different contexts
const obj = {
    name: "Object Context",
    regularFunction: function() {
        console.log("Regular function 'this':", this.name);
    },
    arrowFunction: () => {
        console.log("Arrow function 'this':", this.name); // Different!
    }
};

obj.regularFunction(); // "Object Context"
obj.arrowFunction();   // undefined (lexical this)

// Constructor function
function Person(name) {
    this.name = name;
    this.sayName = function() {
        console.log("My name is", this.name);
    };
}

const person1 = new Person("Alice");
person1.sayName(); // "My name is Alice"

// Binding this
const sayName = person1.sayName;
// sayName(); // Error - this is undefined

const boundSayName = sayName.bind(person1);
boundSayName(); // Works - "My name is Alice"

// Call and Apply
function introduce(greeting, punctuation) {
    console.log(`${greeting}, I'm ${this.name}${punctuation}`);
}

const person2 = { name: "Bob" };
introduce.call(person2, "Hello", "!"); // Hello, I'm Bob!
introduce.apply(person2, ["Hi", "."]); // Hi, I'm Bob.

// ===========================================
// 7.3 ADVANCED PATTERNS
// ===========================================

// Factory Pattern
function createUser(role, name) {
    const roles = {
        admin: () => ({
            name,
            role: "admin",
            permissions: ["read", "write", "delete"]
        }),
        user: () => ({
            name,
            role: "user",
            permissions: ["read"]
        }),
        guest: () => ({
            name,
            role: "guest",
            permissions: []
        })
    };
    
    return roles[role] ? roles[role]() : roles.guest();
}

console.log("\nFactory Pattern:");
console.log("Admin:", createUser("admin", "John"));
console.log("User:", createUser("user", "Jane"));

// Observer Pattern
class EventEmitter {
    constructor() {
        this.events = {};
    }
    
    on(event, listener) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
    }
    
    emit(event, data) {
        if (this.events[event]) {
            this.events[event].forEach(listener => listener(data));
        }
    }
    
    off(event, listenerToRemove) {
        if (this.events[event]) {
            this.events[event] = this.events[event].filter(
                listener => listener !== listenerToRemove
            );
        }
    }
}

console.log("\nObserver Pattern:");
const emitter = new EventEmitter();

const logData = (data) => console.log("Event received:", data);
const logUpper = (data) => console.log("Uppercase:", data.toUpperCase());

emitter.on("message", logData);
emitter.on("message", logUpper);

console.log("Emitting event:");
emitter.emit("message", "Hello Observers!");

emitter.off("message", logUpper);
console.log("\nAfter removing one listener:");
emitter.emit("message", "Second message");

// ===========================================
// 7.4 CURRYING & FUNCTION COMPOSITION
// ===========================================

// Currying: Transforming multi-argument function into sequence of functions
const curry = (fn) => {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        } else {
            return function(...moreArgs) {
                return curried.apply(this, args.concat(moreArgs));
            };
        }
    };
};

const multiplyThree = (a, b, c) => a * b * c;
const curriedMultiply = curry(multiplyThree);

console.log("\nCurrying:");
console.log("curriedMultiply(2)(3)(4):", curriedMultiply(2)(3)(4));
console.log("curriedMultiply(2,3)(4):", curriedMultiply(2, 3)(4));

// Function Composition
const compose = (...fns) => (x) => 
    fns.reduceRight((acc, fn) => fn(acc), x);

const pipe = (...fns) => (x) => 
    fns.reduce((acc, fn) => fn(acc), x);

const add5 = x => x + 5;
const multiplyBy2 = x => x * 2;
const square = x => x * x;

console.log("\nFunction Composition:");
const composed = compose(square, multiplyBy2, add5);
const piped = pipe(add5, multiplyBy2, square);

console.log("compose(add5, multiplyBy2, square)(3):", composed(3)); // ((3+5)*2)^2 = 256
console.log("pipe(add5, multiplyBy2, square)(3):", piped(3)); // ((3+5)*2)^2 = 256 