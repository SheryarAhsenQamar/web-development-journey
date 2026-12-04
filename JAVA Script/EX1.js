
// Variables
let studentName = "Sheri";
let marks = 75;
let totalMarks = 100;

let percentage = (marks / totalMarks) * 100;

// If-Else Conditions
console.log("Student Name:", studentName);
console.log("Percentage:", percentage + "%");

if (percentage >= 80) {
    console.log("Grade: A");
}
else if (percentage >= 60) {
    console.log("Grade: B");
}
else if (percentage >= 40) {
    console.log("Grade: C");
}
else {
    console.log("Result: Fail");
}
