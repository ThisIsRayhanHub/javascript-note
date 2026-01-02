

// textContent/innerText: changes or retrieves to text of the element

const greeting = document.getElementById("greeting");

greeting.textContent =  "Good Night, Developers!";
console.log(greeting.textContent)

// innerHTML

const infoContainer =  document.getElementById("info");
infoContainer.innerHTML = "Click <a href='https://blank.page/' target='_blank'>here</a> to learn more."

console.log(infoContainer)

// stying css using js
greeting.style.color = 'red';
greeting.style.padding = "5px";
greeting.style.border =  "1px solid lightblue"

const textContent = document.getElementsByClassName("text-content");
// console.log(textContent[0])

textContent[0].style.border = "1px solid lightblue";
textContent[0].style.padding = "15px";
textContent[0].style.backgroundColor = "lightblue";