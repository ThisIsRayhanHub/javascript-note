// What are events?

const clickButton = document.getElementById('clickButton');
console.log(clickButton)

const message = document.getElementById('message')

// add click event to the button

clickButton.addEventListener('click', () => {
    alert("The click button was clicked");
    message.innerText = "I am Mamun!"
})


// hover over the div
const hoverDiv = document.getElementById('hoverDiv');

hoverDiv.addEventListener('mouseover', () => {
    hoverDiv.style.backgroundColor = "lightgreen";
    hoverDiv.innerText =  "You're hovering!"
})

hoverDiv.addEventListener('mouseout', () => {
    hoverDiv.style.backgroundColor = 'lightblue';
    hoverDiv.innerText =  "Hover Over Me"
})


// Handling Keyboard Events (keydown and keyup)
const inputField = document.getElementById("inputField");
const keyMessage = document.getElementById("keyMessage");

inputField.addEventListener("keydown", (event) => {
    keyMessage.innerText = `You pressed: ${event.key}`
} )

inputField.addEventListener("keyup", () => {
    keyMessage.innerText =  "You released a key!"
})