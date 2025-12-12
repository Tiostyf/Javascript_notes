/*
/*
---------------------------------------------------------
          JAVASCRIPT HOISTING + TDZ (FULL NOTES)
---------------------------------------------------------

Hoisting:
➡ JS moves variable & function declarations to the top of scope
➡ BUT initialization timing depends on var / let / const

                | Hoisted? | Initialized?         | Access Before Init
----------------|----------|----------------------|---------------------
var             |   YES    | YES (undefined)      | Allowed (undefined)
let             |   YES    | NO (TDZ)             | ❌ Error (TDZ)
const           |   YES    | NO (TDZ)             | ❌ Error (TDZ)

---------------------------------------------------------
TDZ (Temporal Dead Zone):
➡ A zone between hoisting and actual initialization
➡ Variable exists in memory but cannot be accessed
➡ Access during TDZ → ReferenceError
---------------------------------------------------------
*/

// ----------------- Demonstration -----------------

// console.log(a);  // ❌ Error: Cannot access 'a' before initialization (TDZ)
// console.log(b);  // ❌ Error: Cannot access 'b' before initialization (TDZ)
// console.log(c);  // ✔ Prints: undefined (because var is initialized as undefined)

/*
---------------------------------------------------------
Why var console works before declaration?
---------------------------------------------------------
var is hoisted + initialized to undefined
So before assignment:
c --> undefined (value exists)
---------------------------------------------------------
*/

const a = 10;  // TDZ ends for 'a' at this line, now safe to use
let b = 9;     // TDZ ends for 'b' at this line, now safe to use
var c = 8;     // var was accessible before but undefined, now becomes 8

console.log(a); // ✔ 10
console.log(b); // ✔ 9
console.log(c); // ✔ 8

/*
---------------------------------------------------------
FULL EXECUTION FLOW (MEMORY LEVEL)
---------------------------------------------------------

PHASE 1: HOISTING (Memory Creation Phase)
-----------------------------------------
Memory:
a → uninitialized (TDZ)
b → uninitialized (TDZ)
c → undefined       (var gets default value)
---------------------------------------------------------
Note:
let & const exist in memory but locked (TDZ)
var exists and unlocked (undefined)
---------------------------------------------------------

PHASE 2: EXECUTION (Line-by-line run)
-----------------------------------------
console.log(a) → Error (still in TDZ)
console.log(b) → Error (still in TDZ)
console.log(c) → undefined (not TDZ, var accessible)

const a = 10  → TDZ ends for 'a'
let b = 9     → TDZ ends for 'b'
var c = 8     → updates c from undefined to 8

console.log(a) → 10
console.log(b) → 9
console.log(c) → 8
---------------------------------------------------------

IMPORTANT:
let & const = hoisted but not initialized → TDZ → cannot access
var         = hoisted and initialized as undefined → can access

---------------------------------------------------------
ONE-LINE EASY MEMORY TRICK:
---------------------------------------------------------
var = hoisted + initialized (undefined)
let / const = hoisted but NOT initialized (TDZ → error on access)
---------------------------------------------------------
*/
/* 
=======================================================
         DOM MANIPULATION COMPLETE NOTES (ONE PAGE)
=======================================================

DOM Manipulation Categories:
------------------------------------------------------
1. Select Elements
2. Read / Update text content
3. Create / Insert / Remove / Replace elements
4. Modify attributes
5. Modify classes
6. Modify styles (CSS)
7. Cloning nodes
8. Parent / Child / Sibling relationships
=======================================================
*/


// ================= 1. SELECT ELEMENTS =====================
let a1 = document.getElementById("idName");
let b1 = document.querySelector(".className");
let c1 = document.querySelectorAll("p");
let d = document.getElementsByClassName("box");
let e = document.getElementsByTagName("h1");

console.log(a, b, c, d, e);


// ================= 2. TEXT MANIPULATION =====================
// Shows visible text only (ignores hidden)
a.innerText = "Hello from innerText";

// Shows all text (including hidden), no HTML parsing
a.textContent = "Hello from textContent";

// Reads/writes HTML with formatting tags
a.innerHTML = "<b>Hello from innerHTML</b>";


// ================= 3. CREATE ELEMENT ========================
let newDiv = document.createElement("div");
newDiv.innerText = "I am created dynamically";


// ================= 4. INSERT ELEMENTS =======================
// Insert at end of body
document.body.append(newDiv);

// Insert at beginning of body
document.body.prepend(newDiv);

// Insert before a specific element
document.body.before(newDiv);

// Insert after a specific element
document.body.after(newDiv);


// ================= 5. REMOVE ELEMENT ========================
newDiv.remove(); // directly remove element


// ================= 6. REPLACE ELEMENT =======================
let oldElement = document.getElementById("old");
let newElement = document.createElement("p");
newElement.innerText = "I replaced old element";

oldElement.replaceWith(newElement);


// ================= 7. MODIFY ATTRIBUTES =====================
let img = document.getElementById("mypic");

img.setAttribute("src", "newpic.jpg");
img.setAttribute("alt", "new image");
console.log(img.getAttribute("src"));

img.removeAttribute("alt");


// ================= 8. MODIFY CLASS ==========================
a.classList.add("red");
a.classList.remove("box");
a.classList.toggle("hide");  // if present → remove, if not → add
console.log(a.classList.contains("red")); // true/false


// ================= 9. MODIFY STYLE (CSS) ====================
a.style.color = "blue";
a.style.backgroundColor = "yellow";
a.style.fontSize = "30px";
a.style.padding = "10px";


// ================= 10. CLONE NODE ===========================
let clone = a.cloneNode(true); // true = deep clone (children also)
document.body.append(clone);


// ================= 11. PARENT / CHILD / SIBLINGS ==============
console.log(a.parentElement);     // parent node
console.log(a.children);          // HTMLCollection of children
console.log(a.firstElementChild); // first child element
console.log(a.lastElementChild);  // last child element
console.log(a.nextElementSibling);// next sibling
console.log(a.previousElementSibling); // previous sibling


// ================= 12. INSERT ADJACENT HTML ===================
// (beforebegin | afterbegin | beforeend | afterend)
a.insertAdjacentHTML("beforebegin", "<p>Before Element</p>");
a.insertAdjacentHTML("afterbegin", "<p>Inside Start</p>");
a.insertAdjacentHTML("beforeend", "<p>Inside End</p>");
a.insertAdjacentHTML("afterend", "<p>After Element</p>");


// ================= 13. HIDE / SHOW ELEMENT =====================
a.hidden = true;   // hides (display none)
a.hidden = false;  // shows


// ================= 14. DATASET (custom attributes) =============
/*
HTML:
<div id="info" data-user="Rishabh" data-id="101"></div>
*/
let info = document.getElementById("info");
console.log(info.dataset.user); // Rishabh
console.log(info.dataset.id);   // 101

info.dataset.role = "admin"; // add custom data


// ================= 15. DOM FORM UPDATE ========================
let inp = document.getElementById("inp");
inp.value = "Updated Value";  // set text inside input
console.log(inp.value);       // get value


/*
=======================================================
 HTMLCollection vs NodeList (Quick Note)
 ------------------------------------------------------
 HTMLCollection  → Live (auto updates), from getElementsBy*
 NodeList        → Static, from querySelectorAll
=======================================================

=======================================================
 innerText vs textContent vs innerHTML
------------------------------------------------------
innerText   → only visible text
textContent → all text as plain string
innerHTML   → reads/writes HTML tags
=======================================================

END OF DOM MANIPULATION COMPLETE NOTES (ONE PAGE)
=======================================================
*/

