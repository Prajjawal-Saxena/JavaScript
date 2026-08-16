// Singleton
// Object.create

//Object Literal
const mySym = Symbol("key1")

const JsUser = {
    name: "prajjawal",
    "full name": "Prajjawal Saxena",
    [mySym]: "myKey",
    age: 27,
    location: "dewas",
    email: "saxenaprajjawal@gmail.com",
    isLoggedIn: true,
    loginDays: ["Monday", "Saturday"]
    
}

let a = JsUser.email;
let a1 = JsUser["email"]
let b = JsUser["full name"];
let c = JsUser[mySym]

console.log(a);
console.log(a1);
console.log(b);
console.log(c);
