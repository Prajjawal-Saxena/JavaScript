function sayMyName(){
    console.log("p");
    console.log("r");
    console.log("a");
    console.log("j");
    console.log("a");
    console.log("w");
    
}
// sayMyName("prajjawal")


function addTwoNumber (number1, number2){
    // console.log(number1 + number2);
}
addTwoNumber(4, 5)

// Case1: when we story a function with in one variable with the consol.log:
const result = addTwoNumber(4, 5)
// console.log(result);
// It will print undefined because there is no return from the function and console.log just print the statement did not return any thing.

// Case2: return statement with one print (no print if there will we any thing added before return):
function addTwoNumberUpdate (number1, number2){
    return (number1 + number2);
    // console.log("Hello Prajjawal");
    
}
const returnResult = addTwoNumberUpdate(4, 5)
// console.log(returnResult);

function addTwoNumbers (number1, number2){
    console.log(`this function is create to sum two numbers: ${number1} and ${number2}`);
    return (number1 + number2);
    
}
const returnResults = addTwoNumbers(4, 5)
// console.log(returnResults);

function reverseString (key){
    const splitKey = key.split('')
    const reverseKey = splitKey.reverse().join('').toString()
    if(reverseKey == key){
        console.log(`The ${key} is a pallandron`);
    }else{
        console.log(`The ${key} is not  a pallandron`);
    }
}
// reverseString("198")

function loginUserMessage(name){
    return `${name} logged in successfully`
}

loginUserMessage("Prajjawal") // this will shows nothing in the log and there is no print statement in the function and we have not storing this in the variable.
const successMessage = loginUserMessage("Prajjawal")
// console.log(successMessage);
// console.log(loginUserMessage("Prajjawal"));


function greetingUserMessage(name = "sam"){
    if(!name){
        console.log("please enter your name");
        return
    }
    return `${name} logged in successfully`
}

// console.log(greetingUserMessage("prajjawal"));

// How to handle multiple argument
function calculateCartPrice(...num1){
    return num1
}

console.log(calculateCartPrice(200,400,500,600));
// calculateCartPrice(val1, val2, ...num1) => [ 500, 600 ] because 200 and 400 will be taken by val1 and val2
//calculateCartPrice(...num1) => [ 200, 400, 500, 600 ]


const user = {
    username: "hitesh",
    prices: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

// handleObject(user)
handleObject({
    username: "sam",
    price: 399
})

const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

// console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200, 400, 500, 1000]));




