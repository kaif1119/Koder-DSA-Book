// Accept the three sides of triangle and calculate the area using Heron's formula
let a = parseFloat(prompt("Enter the first side of the triangle: "));
let b = parseFloat(prompt("Enter the second side of the triangle: "));
let c = parseFloat(prompt("Enter the third side of the triangle: "));

let s = (a + b + c) / 2; // semi-perimeter
let area = Math.sqrt(s * (s - a) * (s - b) * (s - c)); // Heron's formula

console.log("Area of the triangle:", area.toFixed(2));