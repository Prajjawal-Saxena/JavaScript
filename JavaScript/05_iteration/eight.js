// const myNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const result = myNum.filter((item) => {return item%2==0})
// console.log(result);

// const myNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const result = myNum.map((item) => {return item+10})
// console.log(result);


const myNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const newNumber  = myNum
                    .map( (num) => num*10)
                    .map((num) => num+1)
                    .filter((num) => num>=40)

console.log(newNumber);
