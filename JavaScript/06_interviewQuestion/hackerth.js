function isValid(s){
    const stack = []
    const map = {"(":")", "[":"]", "{":"}"}

    for (let char of s){
        if(map[char]){
            stack.push(char)
        }else{
            const last = stack.pop()
            if(map[last] !== char) return false;
        }
    }

    return stack.length === 0
}

function maxSubArray(num){
    let current = 0, global = -Infinity
    for(let n of num){
        current = Math.max(n, current + n)
        global = Math.max(global, current)
    }
    return global;
}

function anagram(s){
    const map = new Map();
    for(let str of s){
        const stored = str.split('').sort().join('');
        if(!map.has(stored)) map.set(stored, []);
        map.get(stored).push(str);
    }
    return Array.from(map.values());
}

function missingNumber(num){
    let xor = 0;
    for(let i=0; i<=num.length; i++) xor ^ i;
    for(let n of num) xor ^= n;
    return xor;
}

function moveZero(nums){
    let insertPos = 0;
    for(let i=0; i<= nums.length; i++){
        if(nums[i]!==0){
            [nums[insertPos], nums[i]] = [nums[i], nums[insertPos]];
            insertPos;
        }
    }
    return nums;

}