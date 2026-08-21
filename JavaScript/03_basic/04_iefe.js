// Immediately Invoked Function Expression (IEFE)
// (<function>)(execution)

(function dbConnection (){
    console.log("Connected to data base");
    
})();

(() => {
    console.log("Connected to data base");
})();


((name, age) => {
    console.log(`Hey! confirmer your name is ${name} and age is ${age}`);
})("Prajjawal Saxena", 27)