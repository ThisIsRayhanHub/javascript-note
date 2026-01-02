// variables

var number1 = 5; // before 2015 (X)

// let and const variables

let age = 25;

age = 25 + 5;

console.log(age)

const pi = 3.1416;

// pi = 4.56111 (not possible to reassaign new values)

console.log(pi)


// functions 

// old methods of declearing a function

function addNumbers (num1, num2) {
    return num1 + num2;
}

console.log("From genaral function addNumbers:", addNumbers(5, 13));

// modern methods of declearing a function

const addTwoNumbers = (num1, num2) => num1 + num2;

console.log("From arrow function addTwoNumbers:", addTwoNumbers(5, 13));