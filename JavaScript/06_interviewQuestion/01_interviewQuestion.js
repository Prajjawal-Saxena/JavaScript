// 1. Reverse a String (without inbuilt reverse)
let reverseName = ""
function reverse (name){
    for (let i = (name.length)-1; i >= 0; i--) {
        reverseName = reverseName+name[i]               
    }
    return reverseName
}
// console.log(reverse("prajjawal"));

// 2. Check Palindrome
function isPallindrom(s){
    let i = 0; j = (s.length)-1
    while (i<j) {
        if(s[i] !== s[j]){            
            return false
        }
        i++
        j--
    }
    return true
}
console.log(isPallindrom("151"));

// 3. Print Fibonacci Series (first n numbers)
function fabonaciSeries(s){
    let a = 0,b = 1
    let series = [a, b]
    for (let i = 2; i < s; i++) {
        let c = a + b;
        series.push(c);
        a = c;
        b = a;
    }
    // return series; => this will return the array
    console.log(series.join(" "));    
}
console.log(fabonaciSeries("5"));

// 4. Factorial - Recursion & Loop
function factorialRecusrion(n){
    if (n <=1 ) return 1;
    return n * factorialRecusrion(n-1)
}

console.log(factorialRecusrion(5));

// 5. Check Prime Number
function primeChecker(n){
    if(n<2) return false;
    for (let i = 2; i <=Math.sqrt(n); i++) {
        if(n%i === 0) return false;        
    }
    return true;
}
console.log(primeChecker(3));

// 6. Second Largest in Array
function secondLargestNumber(arr){
    let firstNumber = -Infinity, secondNumber = -Infinity
    for (let num of arr) {
        if(num > firstNumber){
            secondNumber = firstNumber
            firstNumber = num            
        }else if (num > secondNumber && num != firstNumber){
            secondNumber = num
        }
        
    }
    return secondNumber;
}

console.log(secondLargestNumber([10, 8, 2, 5, 4, 7]));

// 7. Find Duplicates in Array
function findDuplicate(arr){
    const seen = new Set();
    const duplicate = new Set();
    for (let num of arr) {
        if(seen.has(num)){
            duplicate.add(num)

        }else{
            seen.add(num)  
        }        
    }
    return duplicate;
}

console.log(findDuplicate([10, 8, 2, 5, 4, 7, 2, 6, 5]));

// 8. Remove Duplicates from Array
function removeDuplicateFromArray(arr){
    return [...new Set(arry)];
}

// 9. Swap Two Numbers Without Temp (demonstration)
function swapNumber(num1, num2){
    num1 = num1 + num2;
    num2 = num1 - num2;
    num1 = num1 - num2

    console.log(`Num1 after swap is ${num1} and num2 after swap is ${num2}`)    

}
console.log(swapNumber(141, 250));

// 10. Count Each Character in String
function countEachCharacterInString(s){
    const map = new Map();
    for (const c of s) {
        map.set(c, (map.get(c) || 0) + 1)
    }

    return Object.fromEntries(map)

}
console.log(countEachCharacterInString("Prajjawal"));

// 11. Check Anagram
function anagram(a, b ){
    const normalize = str => str.replace(/\s/g).toLowerCase().split("").sort().join()
    normalize(a) === normalize(b)
}

// 12. Reverse Words in a Sentence
function reverseWord(a){
    return a.split(/\s+/g).reverse().join(" ")  // => This is sentence
    // return a.split("").reverse().join("")  => this is for single word
}
console.log(reverseWord("Prajjawal"));

// 13. Missing Number in Array (1 to n)
function missingNumber(arr) {
    const n = arr.length + 1
    const total = (n * (n+1))/2
    const sum = arr.reduce((acc, num) => acc + num, 0);
    return total-sum

}
console.log(missingNumber([1,2,3,4,5,7,8,9,10]));

// 14. Bubble Sort
function bubbleSort(arr){
    let sorted = [...arr]
    for (let i = 0; i < (sorted.length) -1; i++) {
        for (let j = 0; j < (sorted.length) -1 - i; j++) {
            if(sorted[j] > sorted[j+1]){
                let temp = sorted[j]
                sorted[j] = sorted[j+1]
                sorted[j+1] = temp;
            }
        }
        
    }
    // console.log("Sorted Array: ", sorted)
    return sorted;
}

console.log(bubbleSort([8,4,5,7,8,2,3,5]));

// 15. Count Vowels in String
function countVowel(n){
    const vowel = "aeiou"
    const vowelMap = new Map();
    let count = 0;
    for (const v of n.toLowerCase()) {
       if(vowel.includes(v)){
        // vowelMap.set(v, (vowelMap.get(v) || 0) + 1)
        count++
       }
    }
    return count
    // return vowelMap;
}

console.log(countVowel("Prajjawal Saxena"));

// 16. Check if String Contains Only Digits
function isOnlyDigits(s) {
    return /^\d+$/.test(s);
}

// 17. First Non-Repeated Character
function firstNonRepeated(s){
    const charCount = new Map();
    for (const c of s) {
        charCount.set(c, (charCount.get(c) || 0) + 1);        
    }
    for (let [char, count] of charCount) {
        if(count === 1) return char;
        
    }
    return "_"
}

console.log(firstNonRepeated("aarrtu"));

// 18. Common Elements Between Two Arrays
function commonElements(arr1, arr2) {
    const set1 = new Set(arr1);
    const commonSet = new Set()
    for (const num of arr2) {
        if(set1.has(num)) commonSet.add(num)
    }
    return [...commonSet]
}

console.log(commonElements([2,4,6,8,10],[4,8,12]))

