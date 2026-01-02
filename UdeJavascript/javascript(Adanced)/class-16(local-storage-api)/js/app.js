// initialize the element

const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const messageField = document.getElementById("message")

const saveButton = document.getElementById("saveData");
const clearButton =  document.getElementById("clearForm")



// step-1: function to save data to local storage
function saveFormData () {
    const name = nameField.value;
    const email = emailField.value;
    const message = messageField.value;

    const formData = {
        name,
       email,
       message
    }
    console.log(formData)

    // save the form data to local storage
    localStorage.setItem("formData", JSON.stringify(formData));
    alert("Data saved successfully!")
}

saveButton.addEventListener("click", (event) => {
    event.preventDefault();
    saveFormData();
})

// step-2 load data from local storage

const loadFormData = () => {
    const savedData = localStorage.getItem("formData");
    console.log(savedData)
    if(savedData){
        const parsedData = JSON.parse(savedData);
        console.log("Parsed Data: ", parsedData)
        const name = parsedData.name;
        const email = parsedData.email;
        const message = parsedData.message;
        console.log(name, email, message)

        // show data to input field
        nameField.value = name;
        emailField.value =  email;
        messageField.value = message;
    }
}

document.addEventListener("DOMContentLoaded", loadFormData )

// step-3: clear form data also from local storage


clearButton.addEventListener("click", () => {
    localStorage.removeItem("formData");
    alert("Data cleared successfully!")
})