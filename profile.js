//profile.js - describes the information about the user

//unchanging facts (const)
const firstName = "Sofo";
const lastName = "Makievi";
const nationality = "Georgian";

//changing facts (let)
let age = 20;
let sessionsDone = 1;
let height = "160 sm";
let isStudent = true;

console.log(`--- Profile Card ---
Name: ${firstName} ${lastName}
Nationality: ${nationality}
Age: ${age}
Student: ${isStudent}
Sessions done: ${sessionsDone}`);

sessionsDone += 1;
console.log(`Sessions done: ${sessionsDone}`);

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
