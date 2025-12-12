/*********************************************
 * LEVEL 6: ADVANCED
 * Classes, Async/Await, Promises
 *********************************************/

console.log("\n\n=== LEVEL 6: ADVANCED ===");

// ===========================================
// 6.1 CLASSES (OOP)
// ===========================================

// Base Class
class Animal {
    constructor(name, species) {
        this.name = name;
        this.species = species;
    }
    
    makeSound() {
        return "Some generic sound";
    }
    
    introduce() {
        return `I am ${this.name}, a ${this.species}`;
    }
    
    // Static method (called on class, not instance)
    static info() {
        return "This is an Animal class";
    }
}

// Inheritance
class Dog extends Animal {
    constructor(name, breed) {
        super(name, "Dog"); // Call parent constructor
        this.breed = breed;
    }
    
    // Method overriding
    makeSound() {
        return "Woof! Woof!";
    }
    
    // New method
    fetch() {
        return `${this.name} fetches the ball`;
    }
}

// Using classes
console.log("Classes:");
const genericAnimal = new Animal("Generic", "Mammal");
console.log(genericAnimal.introduce());
console.log(genericAnimal.makeSound());

const myDog = new Dog("Buddy", "Golden Retriever");
console.log(myDog.introduce());
console.log(myDog.makeSound());
console.log(myDog.fetch());
console.log("Static method:", Animal.info());

// ===========================================
// 6.2 PROMISES
// ===========================================

// Creating a Promise
const myPromise = new Promise((resolve, reject) => {
    const success = true; // Change to false to see rejection
    
    setTimeout(() => {
        if (success) {
            resolve("Promise resolved successfully!");
        } else {
            reject("Promise rejected!");
        }
    }, 1000);
});

// Using Promises
console.log("\nPromises:");
myPromise
    .then(result => {
        console.log("Success:", result);
        return "Chained value";
    })
    .then(chainedResult => {
        console.log("Chained:", chainedResult);
    })
    .catch(error => {
        console.error("Error:", error);
    })
    .finally(() => {
        console.log("Promise completed (finally block)");
    });

// Multiple Promises
const promise1 = Promise.resolve("First");
const promise2 = new Promise(resolve => 
    setTimeout(() => resolve("Second"), 500)
);
const promise3 = new Promise(resolve => 
    setTimeout(() => resolve("Third"), 300)
);

Promise.all([promise1, promise2, promise3])
    .then(values => {
        console.log("\nPromise.all - All resolved:", values);
    });

Promise.race([promise2, promise3])
    .then(winner => {
        console.log("Promise.race - Winner:", winner);
    });

// ===========================================
// 6.3 ASYNC/AWAIT
// ===========================================

// Async function always returns a Promise
async function fetchData() {
    console.log("\nAsync/Await:");
    
    try {
        // Simulate API call
        const fakeApiCall = () => 
            new Promise(resolve => 
                setTimeout(() => resolve("Data from server"), 800)
            );
        
        console.log("Fetching data...");
        const data = await fakeApiCall(); // Wait for promise
        console.log("Received:", data);
        
        // Multiple async operations
        const moreData = await new Promise(resolve =>
            setTimeout(() => resolve("More data"), 400)
        );
        console.log("Also received:", moreData);
        
        return [data, moreData];
        
    } catch (error) {
        console.error("Async error:", error);
        throw error;
    }
}

// Call async function
fetchData().then(result => {
    console.log("Final result:", result);
});

// ===========================================
// 6.4 ERROR HANDLING
// ===========================================

function riskyOperation() {
    const random = Math.random();
    
    if (random > 0.5) {
        return "Success!";
    } else {
        throw new Error("Operation failed randomly");
    }
}

console.log("\nError Handling:");

try {
    const result = riskyOperation();
    console.log("Result:", result);
} catch (error) {
    console.error("Caught error:", error.message);
    console.error("Stack trace:", error.stack);
} finally {
    console.log("This always runs");
}

// Custom Error
class ValidationError extends Error {
    constructor(message, field) {
        super(message);
        this.name = "ValidationError";
        this.field = field;
        this.timestamp = new Date();
    }
}

try {
    throw new ValidationError("Invalid email", "email");
} catch (error) {
    if (error instanceof ValidationError) {
        console.error(`${error.name} in ${error.field}: ${error.message}`);
    }
}