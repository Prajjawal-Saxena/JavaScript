const user = {
    username: "prajjawal",
    price: "999",
    
    welComeMessage: function(){
        // console.log(this)
        console.log(`${this.username} , welcome to website`);
        
    }
}

// user.welCome()Message()
// user.username = "saxena"
// user.welComeMessage()

function one(){
    // let usernameame = "prajjawal"
    console.log(this);
    console.log(this.name);
}

// one()

// this.name with in the function return => undefined
// this with in the function return couple of data => undefined


// +++++++++++++++++++ Arrow Function ++++++++++++++++++++++++++++
const chai =  => {
    // let usernameame = "prajjawal"
    console.log(this);
    console.log(this.name);
}

// chai()
/*
Obervation: 
1. this. will not accessible in arrow function as well. 
2. when we simply trying to print the this in arrow function then it will return and empty object.
*/


// const addTwo = (num1, num2) =>  (num1+num2)
   const addTwo = (num1, num2) =>  ({username: "prajjawal"})
console.log(addTwo(2,3));

