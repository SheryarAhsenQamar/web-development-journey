
// Personal Message Analyzer

let message = "  Hello! I am learning JavaScript. JavaScript is interesting and powerful.  ";

// Remove extra spaces
let cleanMessage = message.trim();

// Display original message
console.log("===== MESSAGE ANALYZER =====");

console.log("Original Message:", message);

console.log("Clean Message:", cleanMessage);

// Count total characters
console.log("\n===== CHARACTER ANALYSIS =====");

console.log("Total Characters:", cleanMessage.length);

console.log("First Character:", cleanMessage.charAt(0));

console.log("Last Character:",
cleanMessage.charAt(cleanMessage.length - 1));

// Count words
console.log("\n===== WORD ANALYSIS =====");

let words = cleanMessage.split(" ");

console.log("Total Words:", words.length);

console.log("First Word:", words[0]);

console.log("Last Word:", words[words.length - 1]);

// Search in message
console.log("\n===== MESSAGE SEARCH =====");

console.log("Contains JavaScript:",
cleanMessage.includes("JavaScript"));

console.log("Starts With Hello:",
cleanMessage.startsWith("Hello"));

console.log("Ends With Powerful:",
cleanMessage.endsWith("powerful."));

// Replace repeated words
console.log("\n===== MESSAGE MODIFICATION =====");

let updatedMessage = cleanMessage.replaceAll(
    "JavaScript",
    "Programming"
);

console.log("Updated Message:", updatedMessage);

// Combine strings
let sender = "Sheryar";

let finalMessage = sender.concat(": ", cleanMessage);

console.log("\n===== FINAL MESSAGE =====");

console.log(finalMessage);
