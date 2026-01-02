// How to throw an error

function checkAge (age) {
    if(age < 18) {
        throw new Error("You're not eligible to vote")
    } 

    console.log("You can vote!")
}

// handle the error using try catch finally 
// checkAge(16)
try {
    checkAge(16) // call the function
} catch (error) {
    console.error("Error: ", error.message)
} finally {
  console.log("Age verification completed.")
}



