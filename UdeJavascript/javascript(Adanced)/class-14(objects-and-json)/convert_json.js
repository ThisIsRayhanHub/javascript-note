//  Converting JavaScript Objects to JSON Using JSON.stringify()


// js object
const user = {
    name: "Mamun",
    age: 23,
    isStudent: true,
    hobbies: ["Reading", "Traveling", "Coding"]
}

// convet object to json data
const converToJSONData = JSON.stringify(user);

console.log("Converting Object to JSON: ", converToJSONData)

// advanced example

const person = {
    name: "Alice",
    age: 25,
    password: "12345"
}

// covert to json data

const jsonString = JSON.stringify(person, ["name", "age"]);

console.log(jsonString)