console.log("im a tutorial on the loops");
// let a = 1;
// console.log(a);
// console.log(a + 1);
// console.log(a + 2);
// console.log(a + 3);
// console.log(a + 4);
/*
<------------------------------------------------------------------->
*/
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
let object = {
    name: "Sheryar Ahsen",
    age: 20,
    city: "Karachi"
}
for (const key in object) {
    console.log(key);
}
for (const c of "Sheryar Ahsen"
) {
    console.log(c);
}
console.log("..................................................")
//while loop
let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}
 
do {
    console.log(i);
    i++;
}
while (i <= 10);