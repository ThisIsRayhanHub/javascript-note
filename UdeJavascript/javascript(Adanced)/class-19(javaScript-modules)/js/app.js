import greet from "./greet.js" // default export
import { subtract } from "./main.js" //namly export

console.log("App file is connected!")

console.log(subtract(10, 5))

const greetMe = greet("Mamun");
console.log(greetMe)