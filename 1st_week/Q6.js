// let x = 10;
// let y = 20;

let x = parseInt(prompt("Enter first number: "));
let y = parseInt(prompt("Enter second number: "));

console.log("Before swapping: x =", x, "y =", y);

x = x + y; // 30
console.log("x =", x);
y = x - y; // 10
console.log("y =", y);
x = x - y; // 20
console.log("x =", x);

console.log("After swapping: x =", x, "y =", y); // Output: After swapping: x = 20 y = 10
