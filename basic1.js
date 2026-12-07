var x = 5;
let y = 10;
const z = 15;


x= 105;
y=110;


console.log(x+y+z);

var name ="Alice";
const greeting = "Hello;" + name +"!";
console.log(greeting)

// Scope

{
    console.log(y);
    const localVar = "I am local";
    var globalVar = "I am global";
}

console.log(globalVar);