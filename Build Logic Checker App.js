
// Steps 1-4: Truthy and Falsy demonstration
let truthyOrFalsy = true;
console.log(Boolean(truthyOrFalsy)); // true

truthyOrFalsy = "freeCodeCamp";
console.log(Boolean(truthyOrFalsy)); // true

truthyOrFalsy = "";
console.log(Boolean(truthyOrFalsy)); // false

// Step 5: Removed variable declaration and console.log

// ============================================

// Step 6: Declare hasDeveloperJob
let hasDeveloperJob = true;

// Step 7: if statement using hasDeveloperJob
if (hasDeveloperJob) {
  console.log("Timmy is employed as a developer.");
}

// Step 8: Declare isTimmyAGamer
let isTimmyAGamer = false;

// Step 9: if statement using isTimmyAGamer
if (isTimmyAGamer) {
  console.log("Timmy loves to play World of Warcraft.");
}

// Steps 10-13: timmyAge with if...else
let timmyAge = 14; // Step 13: Set to less than 16

// Steps 11-12: if...else with comparison operator
if (timmyAge >= 16) {
  console.log("Timmy is old enough to drive.");
} else {
  console.log("Timmy is not old enough to drive.");
}