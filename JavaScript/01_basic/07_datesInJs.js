let myDate = new Date()
// console.log(myDate);

// console.table([myDate.toString(), myDate.toDateString(), myDate.toLocaleDateString(), myDate.toLocaleString(), myDate.getTime()])
/*
 (index) │ Values                                                           │
├─────────┼──────────────────────────────────────────────────────────────────┤
│ 0       │ 'Sun Aug 16 2026 11:28:52 GMT+0000 (Coordinated Universal Time)' │
│ 1       │ 'Sun Aug 16 2026'                                                │
│ 2       │ '8/16/2026'                                                      │
│ 3       │ '8/16/2026, 11:28:52 AM'       
*/

let myCreatedDate = new Date(2023, 0, 17)
// console.log(myCreatedDate.toString());

myCreatedDate = new Date("2023-01-17")
// console.log(myCreatedDate.toString());

myCreatedDate = new Date("04-17-2000")
// console.log(myCreatedDate.toString());

// ##### TimeStamp ######
let myTimeStamp = Date.now()
// console.log(myTimeStamp.toString());

let newDate = new Date();
newDate.toLocaleString("Default", {
    weekday: "long",
})
console.log(newDate);






