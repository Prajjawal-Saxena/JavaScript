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

