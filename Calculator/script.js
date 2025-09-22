// --- Calculator functions ---
function addition(a, b) {
  return a + b;
}

function subtraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) return "Error: Division by zero";
  return a / b;
}

// --- Main evaluate function ---
function evaluateExpression(input) {
  // Remove unwanted characters (basic safety)
  const sanitized = input.replace(/[^0-9+\-*/(). ]/g, '');
  
  try {
    // Evaluate using Function constructor instead of eval for safety
    const result = Function(`"use strict"; return (${sanitized})`)();
    return result;
  } catch (error) {
    return "Invalid expression, Please remove the words and input numbers and try again";
  }
}

// --- Event listener ---
document.getElementById("calculateBtn").addEventListener("click", () => {
  const expression = document.getElementById("expression").value.trim();
  if (expression === "") {
    document.getElementById("resultDisplay").textContent = "Please enter an expression";
    return;
  }
  
  const result = evaluateExpression(expression);
  document.getElementById("resultDisplay").textContent = result;
});

//clear 
document.getElementById('clear').addEventListener("click", () => {
    expression.value = "";
     document.getElementById("resultDisplay").textContent = "";
});
