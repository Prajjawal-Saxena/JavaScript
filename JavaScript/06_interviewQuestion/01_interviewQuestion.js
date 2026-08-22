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
