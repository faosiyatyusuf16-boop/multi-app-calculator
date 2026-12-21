// State Variables
let currentMode = "standard"; // 'standard' or 'quadratic'

// DOM Elements
const display = document.getElementById("display");
const standardScreen = document.getElementById("standard-screen");
const quadraticScreen = document.getElementById("quadratic-screen");
const standardKeypad = document.getElementById("standard-keypad");
const quadraticKeypad = document.getElementById("quadratic-keypad");
const calcTitle = document.getElementById("calc-title");
const toggleBtn = document.getElementById("toggle-btn");

// Toggle Calculator Screens
function toggleMode() {
  if (currentMode === "standard") {
    currentMode = "quadratic";
    calcTitle.innerText = "Quadratic Solver";
    toggleBtn.innerText = "Switch to Standard";

    standardScreen.classList.add("hidden");
    standardKeypad.classList.add("hidden");
    quadraticScreen.classList.remove("hidden");
    quadraticKeypad.classList.remove("hidden");
  } else {
    currentMode = "standard";
    calcTitle.innerText = "Standard Calculator";
    toggleBtn.innerText = "Switch to Quadratic";

    quadraticScreen.classList.add("hidden");
    quadraticKeypad.classList.add("hidden");
    standardScreen.classList.remove("hidden");
    standardKeypad.classList.remove("hidden");
  }
}

// Standard Calculator Functions
function appendNumber(num) {
  display.value += num;
}

// Appends operators with spaces before and after
function appendOperator(op) {
  if (display.value === "" && op !== "-") return; // Prevent leading operators except minus

  // Add space before and after operator
  display.value += ` ${op} `;
}

function appendTrig(func) {
  display.value += `${func}(`;
}

function clearScreen() {
  display.value = "";
}

function clearQuadratic() {
  document.getElementById("quad-a").value = "";
  document.getElementById("quad-b").value = "";
  document.getElementById("quad-c").value = "";
  document.getElementById("quad-result").innerText = "Enter a, b, and c";
}

// Primary Master Solve Function
function solve() {
  if (currentMode === "standard") {
    solveStandard();
  } else {
    solveQuadratic();
  }
}

// Standard & Trigonometric Calculation Solver
function solveStandard() {
  let expression = display.value;

  if (!expression) return;

  try {
    // Replace trigonometric functions with JS Math equivalents in degrees
    // Convert input degrees to radians using: degrees * (Math.PI / 180)
    expression = expression.replace(/sin\(([^)]+)\)/g, (match, angle) => {
      return Math.sin(eval(angle) * (Math.PI / 180));
    });
    expression = expression.replace(/cos\(([^)]+)\)/g, (match, angle) => {
      return Math.cos(eval(angle) * (Math.PI / 180));
    });
    expression = expression.replace(/tan\(([^)]+)\)/g, (match, angle) => {
      return Math.tan(eval(angle) * (Math.PI / 180));
    });

    // Evaluate the formatted mathematical expression
    let result = eval(expression);

    // Round long decimals to 4 places for cleanliness
    if (typeof result === "number" && !Number.isInteger(result)) {
      result = parseFloat(result.toFixed(4));
    }

    display.value = result;
  } catch (error) {
    display.value = "Error";
    setTimeout(() => clearScreen(), 1500);
  }
}

// Quadratic Equation Solver: ax² + bx + c = 0
function solveQuadratic() {
  const a = parseFloat(document.getElementById("quad-a").value);
  const b = parseFloat(document.getElementById("quad-b").value);
  const c = parseFloat(document.getElementById("quad-c").value);
  const resultDiv = document.getElementById("quad-result");

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    resultDiv.innerText = "Please fill in all 3 fields.";
    return;
  }

  if (a === 0) {
    resultDiv.innerText = "'a' cannot be 0 in quadratic.";
    return;
  }

  // Calculate Discriminant: b² - 4ac
  const discriminant = b * b - 4 * a * c;

  if (discriminant > 0) {
    // Two real and distinct roots
    const x1 = ((-b + Math.sqrt(discriminant)) / (2 * a)).toFixed(2);
    const x2 = ((-b - Math.sqrt(discriminant)) / (2 * a)).toFixed(2);
    resultDiv.innerHTML = `x₁ = ${x1} | x₂ = ${x2}`;
  } else if (discriminant === 0) {
    // One real root
    const x = (-b / (2 * a)).toFixed(2);
    resultDiv.innerHTML = `x = ${x} (Repeated)`;
  } else {
    // Complex roots
    const realPart = (-b / (2 * a)).toFixed(2);
    const imagPart = (Math.sqrt(-discriminant) / (2 * a)).toFixed(2);
    resultDiv.innerHTML = `x = ${realPart} ± ${imagPart}i`;
  }
}
