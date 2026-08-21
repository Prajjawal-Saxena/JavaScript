const familyName = ["prajjawal", "akshita", "anshita", "rajni"]

const nameReturn = familyName.forEach( (item) => {
    // console.log(item);
    return item;    
} )

// This will return undefined.
// console.log(nameReturn);

// We have filter which return
// const myNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const result = myNum.filter( (item) => item%2 == 0)
// console.log(result);

// const myNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const result = myNum.filter(function(item){
//     return item%2==0
// })

// console.log(result);

const myNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const result = []

myNum.forEach( (item) => {
    if(item>1){
        result.push(item)
    }
})

console.log(result);




