/*********************************************
 * LEVEL 9: PRACTICE PROJECTS & FINAL NOTES
 * Mini Projects and Best Practices
 *********************************************/

console.log("\n\n=== LEVEL 9: PRACTICE PROJECTS ===");

// ===========================================
// 9.1 MINI PROJECT: POMODORO TIMER
// ===========================================

class PomodoroTimer {
    constructor(workMinutes = 25, breakMinutes = 5) {
        this.workTime = workMinutes * 60;
        this.breakTime = breakMinutes * 60;
        this.timeLeft = this.workTime;
        this.isRunning = false;
        this.isWorkSession = true;
        this.interval = null;
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            console.log(`Timer started: ${this.isWorkSession ? 'Work' : 'Break'} session`);
            
            this.interval = setInterval(() => {
                this.timeLeft--;
                
                if (this.timeLeft <= 0) {
                    this.switchSession();
                }
                
                this.displayTime();
            }, 1000);
        }
    }
    
    pause() {
        if (this.isRunning) {
            this.isRunning = false;
            clearInterval(this.interval);
            console.log("Timer paused");
        }
    }
    
    reset() {
        this.pause();
        this.timeLeft = this.isWorkSession ? this.workTime : this.breakTime;
        console.log("Timer reset");
        this.displayTime();
    }
    
    switchSession() {
        this.isWorkSession = !this.isWorkSession;
        this.timeLeft = this.isWorkSession ? this.workTime : this.breakTime;
        console.log(`Switched to ${this.isWorkSession ? 'Work' : 'Break'} session`);
    }
    
    displayTime() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        const formatted = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        console.log(`Time left: ${formatted} (${this.isWorkSession ? 'Work' : 'Break'})`);
    }
}

console.log("\nPomodoro Timer Project:");
const timer = new PomodoroTimer(0.1, 0.05); // Short times for demo
timer.displayTime();
// timer.start(); // Uncomment to see timer in action
// setTimeout(() => timer.pause(), 3000);
// setTimeout(() => timer.reset(), 4000);

// ===========================================
// 9.2 MINI PROJECT: QUIZ APP
// ===========================================

class Quiz {
    constructor() {
        this.questions = [
            {
                question: "What is 2 + 2?",
                options: ["3", "4", "5", "6"],
                answer: 1
            },
            {
                question: "Which language runs in browsers?",
                options: ["Java", "C", "Python", "JavaScript"],
                answer: 3
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style System",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                answer: 2
            }
        ];
        this.currentQuestion = 0;
        this.score = 0;
    }
    
    displayQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            console.log(`Quiz complete! Score: ${this.score}/${this.questions.length}`);
            return;
        }
        
        const q = this.questions[this.currentQuestion];
        console.log(`\nQuestion ${this.currentQuestion + 1}: ${q.question}`);
        q.options.forEach((option, index) => {
            console.log(`${index + 1}. ${option}`);
        });
    }
    
    answerQuestion(choice) {
        const q = this.questions[this.currentQuestion];
        const isCorrect = choice === q.answer;
        
        if (isCorrect) {
            this.score++;
            console.log("✅ Correct!");
        } else {
            console.log(`❌ Wrong! Correct answer: ${q.options[q.answer - 1]}`);
        }
        
        this.currentQuestion++;
        this.displayQuestion();
        return isCorrect;
    }
}

console.log("\nQuiz App Project:");
const quiz = new Quiz();
quiz.displayQuestion();
// Simulate answers
console.log("\nSimulating answers...");
quiz.answerQuestion(2); // Answer: 4 (correct)
quiz.answerQuestion(4); // Answer: JavaScript (correct)
quiz.answerQuestion(3); // Answer: Cascading Style Sheets (correct)

// ===========================================
// 9.3 BEST PRACTICES & TIPS
// ===========================================

console.log("\n\n=== BEST PRACTICES ===");

// 1. Use const by default, let when needed
const bestPractice1 = "Use const for values that don't change";

// 2. Use template literals
const name = "John";
const greeting = `Hello, ${name}!`; // Good
// const greeting = "Hello, " + name + "!"; // Avoid

// 3. Use strict equality
if (value === "test") { } // Good
if (value == "test") { }  // Avoid

// 4. Use arrow functions for callbacks
[1, 2, 3].map(x => x * 2); // Good
[1, 2, 3].map(function(x) { return x * 2; }); // Okay but verbose

// 5. Destructure objects and arrays
const { firstName, lastName } = user; // Good
const first = user.firstName; // Okay but verbose

// 6. Use optional chaining
const city = user?.address?.city; // Good
const city2 = user && user.address && user.address.city; // Old way

// 7. Handle errors properly
try {
    riskyOperation();
} catch (error) {
    console.error("Error:", error);
    // Don't just console.log and continue
}

// 8. Write clean, readable code
function calculateTotal(items) {
    const subtotal = items.reduce((sum, item) => sum + item.price, 0);
    const tax = subtotal * 0.08;
    return subtotal + tax;
}

// 9. Comment your code
/**
 * Calculates the area of a circle
 * @param {number} radius - The radius of the circle
 * @returns {number} The area of the circle
 */
function circleArea(radius) {
    return Math.PI * radius * radius;
}

// 10. Practice regularly!
console.log("\n🎯 Remember: Practice makes perfect!");
console.log("📚 Build projects to reinforce learning");
console.log("🔍 Read others' code to learn patterns");
console.log("💡 Challenge yourself with coding problems");

// ===========================================
// 9.4 WHAT TO LEARN NEXT
// ===========================================

console.log("\n\n=== NEXT STEPS ===");

const learningPath = [
    "1. Node.js - Server-side JavaScript",
    "2. Express.js - Web framework",
    "3. React/Vue/Angular - Frontend frameworks",
    "4. TypeScript - Typed JavaScript",
    "5. Databases (MongoDB, PostgreSQL)",
    "6. Testing (Jest, Cypress)",
    "7. DevOps & Deployment",
    "8. Advanced Patterns & Architecture"
];

console.log("Continue your journey with:");
learningPath.forEach(step => console.log(step));

console.log("\n🚀 Happy coding! You've completed the JavaScript journey!");