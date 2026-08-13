console.log(2>1);
console.log(2<1);
console.log("2"<5);
console.log("2" == 2);
console.log("2" === 2);

console.log(null > 0);
console.log(null < 0);
console.log(null == 0);

console.log(undefined > 0);
console.log(undefined < 0);
console.log(undefined == 0);

console.table([(2>1), (2<1), ("2"<5), ("2" == 2), ("2" === 2), (null > 0), (null < 0), (null == 0), (null <= 0), (undefined > 0), (undefined < 0), (undefined == 0)])

/*
┌─────────┬────────┐
│ (index) │ Values │
├─────────┼────────┤
│ 0       │ true   │
│ 1       │ false  │
│ 2       │ true   │
│ 3       │ true   │
│ 4       │ false  │
│ 5       │ false  │
│ 6       │ false  │
│ 7       │ false  │
│ 8       │ true   │
│ 9       │ false  │
│ 10      │ false  │
│ 11      │ false  │
└─────────┴────────┘
*/








