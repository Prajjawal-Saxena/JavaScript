// const lmsUser = new Object()

const lmsUser = {}
lmsUser.name = "prajjawal"
lmsUser.id = "LMS-504"
lmsUser.inLoggedIn = true

// console.log(lmsUser);

const regularUser = {
    email: "saxenaprajjawal@gmail.com",
    fullName: {
        userFullname: {
            firstName: "prajjawal",
            lastName: "saxena"
        }
    }
}

// console.log(regularUser.fullName.userFullname.firstName);
const obj1 = {1:"a", 2: "b", 3: "c"}
const obj2 = {4:"a", 5: "b", 6: "c"}
const obj3 = {7:"a", 8: "b", 9: "c"}

const obj4 = {obj1, obj2, obj3}
// console.log(obj4);

const obj5 = Object.assign({}, obj1, obj2, obj3)
// console.log(obj5);

const obj6 = {...obj1, ...obj2, ...obj3}
// console.log(obj6);

const course = {
    book: 10,
    type: "All",
    Author: "Prajjawal"
}

const {Author:at} = course
console.log(at);




