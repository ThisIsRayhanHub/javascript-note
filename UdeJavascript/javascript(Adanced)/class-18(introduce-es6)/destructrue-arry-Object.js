//  Destructuring Arrays and Objects

// array destructuring

const fruits = ['apple', 'banana', 'cherry']; // array

const [first, second, third] = fruits;

console.log(third)


// object destructuring
const user = {
    name: "Mamun",
    age: 23,
    email : "mamun@gmail.com",
    city: "Dhaka"
}

const {name, age, email, city} = user;

console.log(`Hi, this is ${name}. I am ${age} years old and from ${city}.`)

// nested destructuring

const person = {
    fullName: "Joy",
    address: {
        town: "Paris",
        zip: "123",
    },
    hobbies: ["Reading", "Travelling", "Coding"]
}

const {fullName, address: {town, zip}, hobbies} = person; // 1st time destructuring

const [x, y, z] = hobbies;

console.log(`I am from ${town} and the zip code is ${zip}`)

console.log(z)