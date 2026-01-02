// Parsing JSON Strings Back into Objects with JSON.parse()

const user = {
    name: "Mamun",
    age: 23,
    isStudent: true,
    hobbies: ["Reading", "Traveling", "Coding"]
}

// convert to JSON data
const ConvertToJSON = JSON.stringify(user);
console.log(ConvertToJSON)

// back to normal js object

const convertToNormalObject = JSON.parse(ConvertToJSON);

console.log(convertToNormalObject)