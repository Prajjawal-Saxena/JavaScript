const num = 400.654
// console.log(num);

const num1 = new Number(100);
// console.log(num1);

// console.log(num.toString().length);
// console.log(num.toFixed(1));

const otherNumber = 123.8966
// console.log(otherNumber.toPrecision(6));

const newNum = 1000000;
// console.log(newNum.toLocaleString("en-IN"));

// ++++++++++++++++++++++++++++++MATH+++++++++++++++++++++++++++++++++++++

// console.log(Math);
// console.log(Math.abs(-4));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.8));
// console.log(Math.round(1.2));
// console.log(Math.min(23,54,34,76,123));
// console.log(Math.max(23,54,65,23,123,434));
// console.log(Math.random());

// console.log(Math.floor(Math.random()*10) + 1);
const minVal = 900
const maxVal = 999

// console.log(Math.random().toPrecision(6));
// console.log(Math.floor(Math.random() * (maxVal - minVal - 1)) + minVal);

//Case 1: 8-Digit Random Number (10000000 - 99999999)
const minVal1 = 10000000;  // Smallest 8-digit number
const maxVal1 = 99999999;  // Largest 8-digit number

const random8Digit = Math.floor(Math.random() * (maxVal1 - minVal1 + 1)) + minVal1;
// console.log(random8Digit); // e.g., 45628374

//Case 2: 8-Digit Number Starting with 9 (90000000 - 99999999)
const minVal2 = 90000000;  // Smallest 8-digit number starting with 9
const maxVal2 = 99999999;  // Largest 8-digit number

const random8DigitStartWith9 = Math.floor(Math.random() * (maxVal2 - minVal2 + 1)) + minVal2;
// console.log(random8DigitStartWith9); // e.g., 95628374

const randomNumber = function(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min
}
console.log(randomNumber(15, 20));















