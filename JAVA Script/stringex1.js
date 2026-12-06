
// Student Information Analyzer

let fullName = "  Sheryar Ahsen Qamar  ";
let university = "COMSATS University";
let degree = "Software Engineering";

// Remove extra spaces
let cleanName = fullName.trim();

// Display basic information
console.log("===== STUDENT INFORMATION =====");

console.log("Full Name:", cleanName);
console.log("University:", university);
console.log("Degree:", degree);

// String Length
console.log("\n===== STRING ANALYSIS =====");

console.log("Name Length:", cleanName.length);
console.log("University Length:", university.length);

// Uppercase and Lowercase
console.log("\n===== CASE CONVERSION =====");

console.log("Uppercase Name:", cleanName.toUpperCase());
console.log("Lowercase Name:", cleanName.toLowerCase());

// Extract first name
console.log("\n===== STRING SLICING =====");

console.log("First Name:", cleanName.slice(0, 7));

// Find a word
console.log("\n===== SEARCHING =====");

console.log("Position of University:", university.indexOf("University"));

console.log("Contains Software:",
degree.includes("Software"));

// Replace a word
console.log("\n===== REPLACEMENT =====");

let updatedDegree = degree.replace("Software", "Computer");

console.log("Updated Degree:", updatedDegree);
