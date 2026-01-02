
// get element by id
const header = document.getElementById("header");
header.innerText = "Hi, I am Mamun"

// get element by class name

const loveProgramming =  document.getElementsByClassName("love-programming");
console.log(loveProgramming[0])

// querySelector(): first child
const firstMessage = document.querySelector(".message");
console.log(firstMessage.innerText)

// querySelectorAll() : all children

const allMessages =  document.querySelectorAll(".message");
allMessages.forEach((message) => console.log(message.textContent))
// console.log(allMessages)