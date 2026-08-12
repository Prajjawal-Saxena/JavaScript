let name = "prajjawal"
console.log(typeof name);

// Example 1
let nameValue = Number(name);
console.log(nameValue);

// Example 2
let value = "33"
let numValue = Number(value);
console.log(numValue);

// Example 3
let p1State = true
let p2State = false

let p1UpdateState = Number(p1State);
let p2UpdateState = Number(p2State);

console.log(p1UpdateState, p2UpdateState);
console.table([nameValue, numValue, p1UpdateState, p2UpdateState])

/*
a) When trying to convert the string to Number and if it is not a number, Then after conversion it shows NaN which is correct => Example 1
b) Conversion of "33" => 33
c) Boolean true => 1 and false => 0

*/

//  *************** Operations **********************

let opNum = 3;
let negOpNum = -opNum;
console.table([(negOpNum), (2+2), (2-2), (2*2), (2/2), (2%3), (2**3)])

let str1 = "hello"
let str2 = " prajjawal"
let userName = str1+str2
console.log(userName)

// Resolve from left to right and consider string first .. 
console.log(1 + 2 + "3")
console.log("1" + 2 + 3)

// pre and post incremental operations
let x = 2
let y = x++
console.log(y)

let x1 = 2
let y1 = ++x1
console.log(y1)



