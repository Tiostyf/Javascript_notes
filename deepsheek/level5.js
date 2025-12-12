/*********************************************
 * LEVEL 5: DOM MANIPULATION
 * Working with HTML Elements
 *********************************************/

console.log("\n\n=== LEVEL 5: DOM MANIPULATION ===");

/*
For DOM manipulation to work, you need an HTML file with:
<body>
    <div id="app"></div>
    <button id="myButton">Click Me</button>
    <ul id="todoList"></ul>
</body>
*/

// ===========================================
// 5.1 SELECTING ELEMENTS
// ===========================================

// Uncomment these when running in browser
/*
const appDiv = document.getElementById("app");
const button = document.querySelector("#myButton");
const allButtons = document.querySelectorAll("button");
const listItems = document.getElementsByClassName("item");
*/

console.log("DOM Selection methods ready (uncomment for browser)");

// ===========================================
// 5.2 CREATING & MODIFYING ELEMENTS
// ===========================================

function createElementExample() {
    // Create element
    const newDiv = document.createElement("div");
    newDiv.id = "newElement";
    newDiv.className = "box";
    newDiv.textContent = "Hello DOM!";
    
    // Add styles
    newDiv.style.color = "white";
    newDiv.style.backgroundColor = "blue";
    newDiv.style.padding = "20px";
    newDiv.style.margin = "10px";
    
    // Add to page
    // document.body.appendChild(newDiv);
    
    console.log("Element created (check browser)");
}

// ===========================================
// 5.3 EVENT HANDLING
// ===========================================

function setupEvents() {
    // Get button (would work in browser)
    // const btn = document.getElementById("myButton");
    
    // Event Listener
    /*
    btn.addEventListener("click", function(event) {
        console.log("Button clicked!");
        console.log("Event type:", event.type);
        console.log("Target:", event.target);
        
        // Toggle color
        event.target.style.backgroundColor = 
            event.target.style.backgroundColor === "red" ? "blue" : "red";
    });
    
    // Multiple events
    btn.addEventListener("mouseover", () => {
        console.log("Mouse over button");
    });
    
    btn.addEventListener("mouseout", () => {
        console.log("Mouse left button");
    });
    */
    
    console.log("Event handlers ready (uncomment for browser)");
}

// ===========================================
// 5.4 TODO LIST EXAMPLE
// ===========================================

class TodoList {
    constructor() {
        this.todos = [];
        this.counter = 1;
    }
    
    addTodo(text) {
        const todo = {
            id: this.counter++,
            text: text,
            completed: false,
            timestamp: new Date().toLocaleTimeString()
        };
        this.todos.push(todo);
        this.render();
        return todo;
    }
    
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.render();
        }
    }
    
    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.render();
    }
    
    render() {
        // This would update the DOM in a real app
        console.log("\nCurrent Todos:");
        this.todos.forEach(todo => {
            console.log(`${todo.completed ? '✓' : '○'} ${todo.text} (${todo.timestamp})`);
        });
    }
}

// Test TodoList
console.log("\nTodo List Example:");
const myTodoList = new TodoList();
myTodoList.addTodo("Learn JavaScript");
myTodoList.addTodo("Build a project");
myTodoList.toggleTodo(1);
myTodoList.addTodo("Practice daily");
myTodoList.deleteTodo(2);