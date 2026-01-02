// Spread and Rest Operators

// spread operator (...): expands an array or object (make a copy of the array or object)
// rest operator (...): collects remaining elements into an array or object

// example of spread operator
const numbers = [1, 2, 3]; // will add 2 elements: 4, 5

const newNumbers = [...numbers, 4, 5]

console.log(numbers) // [ 1, 2, 3, 4, 5 ]
console.log(newNumbers)

// use spread operator in a object
const user = {
    name: 'John',
    age: 30
}

const updatedUser =  {...user, city: "New York City"}

console.log(user)
console.log(updatedUser)


// rest operator (...)

const oldNumbers = [10, 20, 30, 40];

const [first, second,  ...t] = oldNumbers;

console.log(first);
console.log(second)
console.log(t)