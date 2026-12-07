
// SECTION 1: BASIC ARRAY CONCEPTS

/** Creating an array containing students' marks */
let marks = [85, 90, 75, 60, 95];

/** Printing the complete array */
console.log("Original Array:", marks);

/** Accessing the first element (index starts from 0) */
console.log("First Mark:", marks[0]);

/** Accessing the third element */
console.log("Third Mark:", marks[2]);

/** Finding the total number of elements */
console.log("Total Elements:", marks.length);

/** Changing the value of the second element */
marks[1] = 92;

/** Printing the updated array */
console.log("Updated Array:", marks);


// SECTION 2: INTERMEDIATE ARRAY CONCEPTS

/** Adding a new element at the end of the array */
marks.push(88);
console.log("After Push:", marks);

/** Removing the last element from the array */
marks.pop();
console.log("After Pop:", marks);

/** Adding a new element at the beginning */
marks.unshift(70);
console.log("After Unshift:", marks);

/** Removing the first element from the array */
marks.shift();
console.log("After Shift:", marks);

/** Finding the index of a particular element */
console.log("Index of 75:", marks.indexOf(75));

/** Checking whether a particular element exists */
console.log("Is 95 Present?", marks.includes(95));

/** Sorting array elements in ascending order */
marks.sort((a, b) => a - b);
console.log("Sorted Array:", marks);


// SECTION 3: PRACTICAL ARRAY OPERATIONS

/** Printing all array elements using a for loop */
console.log("All Marks:");

for (let i = 0; i < marks.length; i++) {

    /** Printing the current element */
    console.log(marks[i]);
}

/** Creating a variable to store the total marks */
let total = 0;

/** Calculating the sum of all elements */
for (let i = 0; i < marks.length; i++) {

    /** Adding the current mark to the total */
    total = total + marks[i];
}

/** Displaying the total marks */
console.log("Total Marks:", total);

/** Assuming the first element is the highest mark */
let highest = marks[0];

/** Checking every element to find the highest mark */
for (let i = 1; i < marks.length; i++) {

    /** Comparing the current mark with the highest mark */
    if (marks[i] > highest) {

        /** Updating the highest mark */
        highest = marks[i];
    }
}

/** Displaying the highest mark */
console.log("Highest Mark:", highest);
