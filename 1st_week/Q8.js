// Accept the parameters and calculate the Compound Interest & print it on STDOUT (Use Math class methods)
let principal = parseFloat(prompt("Enter the principal amount: "));
let rate = parseFloat(prompt("Enter the annual interest rate (in %): "));
let time = parseFloat(prompt("Enter the time period (in years): "));

let compoundInterest = principal * Math.pow((1 + rate / 100), time) - principal;

console.log("Compound Interest:", compoundInterest.toFixed(2));    