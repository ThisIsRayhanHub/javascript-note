// form submission

const feedBackForm = document.getElementById("feedBackForm");
console.log(feedBackForm)

feedBackForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const feedback = feedBackForm.elements["feedback"].value;
   
    if (!feedback) {
        alert("Please write your feedback")
    } else {
       console.log("Feedback submitted:", feedback); 
       alert('Thank you for your feedback!')
    }

})