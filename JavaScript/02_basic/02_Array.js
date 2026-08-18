const myTech = ["python", "java", "js"]
const myAITech = ["langChain", "langGraph", "AgenticAI"]

// myTech.push(myAITech)
// console.log(myTech);

// let aiTech = myTech[3][1]
// console.log(aiTech);

// let allHero = myTech.concat(myAITech)
// console.log(allHero);

const allNewHero = [...myTech, ...myAITech]
console.log(allNewHero);

// const complexArray = [1, 2, 3, [4, 5, 6], 7, [8, [9, 10]] ]
// const realComplexArray = complexArray.flat(Infinity)
// console.log(realComplexArray);


let a = Array.isArray("prajjawal");
let b = Array.from("saxena");
let c = Array.from({name:"prajjawal"}) //interesting

console.log(a)
console.log(b)
console.log(c)

let sc1 = 100;
let sc2 = 200;
let sc3 = 300;

// let arrayScore = Array.of(sc1, sc2, sc3)
// console.log(arrayScore);






// let myName = "141"
// let arrayName = myName.split('')
// // console.log(arrayName);

// let reverseName = arrayName.reverse().join('').toString()
// if(reverseName == myName){
//     console.log(`the number ${myName} is palindrom number`);
// }else{
//     console.log(`the number ${myName} is not palindrom number`);
// }







