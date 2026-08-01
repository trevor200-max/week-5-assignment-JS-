//No.1
// check if a person is eligible

let age = 20;

if (age >= 18) {
  console.log("eligible to vote");
} else {
  console.log("not eligible to vote");
}

//No.2
// print grade based on score

let score = 75;

if (score >= 70 && score <= 100) {
  console.log("A");
} else if (score >= 60) {
  console.log("B");
} else if (score >= 50) {
  console.log("C");
} else {
  console.log("F");
}

//No.3
// Find the largest of two numbers

let a = 20;
let b = 15;

if (a > b) {
  console.log(a);
} else {
  console.log(b);
}

//No.4
// username and password check

let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234") {
  console.log("login successful");
} else {
  console.log("invalid username or password");
}

//No.5
//print numbers 1 to 20

for (let i = 2; i <= 50; i++) {
  console.log(i);
}

//No.6
// print even numbers from 2 to 50

for (let i = 2; i <= 50; i += 2) {
  console.log(i);
}

//No.7
// print odd numbers from to 25

for (let i = 1; i <= 25; i += 2) {
  console.log(i);
}

//No.8
// multiplication table of 7

for (let i = 1; i <= 12; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

//No.9
// print 1-20 using a while loop

let i = 1;

while (i <= 20) {
  console.log(i);
  i++;
}

//No.10
//even numbers(while loop)

let t = 2;

while (t <= 50) {
  console.log(t);
  t += 2;
}

//No.11
//sum of 1-100

let sum = 0;
let B = 1;

while (B <= 100) {
  sum += B;
  B++;
}
console.log(sum);

//No.12
//multiplication table of 8

let c = 1;

while (c <= 12) {
  console.log(`8 x ${c} = ${8 * c}`);
  c++;
}
