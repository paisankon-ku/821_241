// String, number, boolean
let name = "John"; // string
let age = 30; // number
let isStudent = true; // boolean

const PI = 3.14; // constant

name = "Jane"; // reassigning variable

// PI = 3.14159; // error: cannot reassign a constant

console.log("Name:", name );
console.log("Age:", age);
console.log("PI:", PI);

/** 
 == คือ การเปรียบเทียบค่า
 != คือ การเปรียบเทียบค่าไม่เท่ากัน
 < คือ การเปรียบเทียบค่าน้อยกว่า
 > คือ การเปรียบเทียบค่ามากกว่า
 <= คือ การเปรียบเทียบค่าน้อยกว่าหรือเท่ากับ
 >= คือ การเปรียบเทียบค่ามากกว่าหรือเท่ากับ
 */
/**
 + คือ การบวก
 - คือ การลบ
 * คือ การคูณ
 / คือ การหาร
 % คือ การหารเอาเศษ
 */

let x = 1;
let y = 5;

let sum = x * y;
console.log("Sum:", sum); 

let a = 10;
let b = 3;
let c = a > b;
console.log("คําตอบ", c); 


//if statement
/*

if (x > y) {
    console.log("x is greater than y");
}
*/

//if else statement

if (x > y) {
    console.log("x is greater than y");
} else {
    console.log("x is not greater than y");
}

let score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}