 // Task: Create a function to display the current date and time in a user-friendly format.

function displayDateTime () {
    const now =  new Date(); //current date and time


    // get individual parts of the date and time
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // format the date and time
    const formatteDate =  `${day}/${month}/${year}`; // 21/11/2024
    const formattedTime =  `${hours}:${minutes}:${seconds}`; // 12:00:00

    console.log(`Today's date is:  ${formatteDate}`)
    console.log(`Current time is:  ${formattedTime}`)
}


// call the function
displayDateTime();