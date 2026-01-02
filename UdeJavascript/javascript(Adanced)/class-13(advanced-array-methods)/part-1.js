// Iterating Over Arrays Using map(), filter(), and reduce()

// 1. map() methods: 

const numbers = [1, 2, 3, 4]; //orginal array

const squares = numbers.map(number => number ** 2); // coppied array
console.log(squares)

squares[1] = 5;

console.log("Modified: ", squares)
console.log(numbers)


// 2. filter() methods: a specific condition

const myFavoriteNumbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = myFavoriteNumbers.filter(num => num % 2 === 0);
console.log("Even numbers: ", evenNumbers)


// reduce() methods: produce a single value (sum, total product prices);

const products = [10, 20, 30];

const total = products.reduce((accumulator, current) => accumulator + current , 0);
console.log("Total price: ", total)

// product display: map()
// product filtering: filter()
// price calculation: reduce()