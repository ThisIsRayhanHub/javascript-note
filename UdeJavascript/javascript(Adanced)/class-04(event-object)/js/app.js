// event objects

const form = document.getElementById('myForm');
const nameInput = document.getElementById('nameInput')
const formMessage = document.getElementById('formMessage')


form.addEventListener('submit', (event) => {
    event.preventDefault(); // prevent reloading
    console.log(nameInput.value)
    formMessage.innerText = `Form submitted by: ${nameInput.value}`
})