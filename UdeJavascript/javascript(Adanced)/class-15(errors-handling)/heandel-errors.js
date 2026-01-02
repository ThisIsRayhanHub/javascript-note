//  Using try, catch, and finally to Handle Errors

/* 
=> try: code block where an error occurred

=> catch: excutes where an error occurred

=> finally: all executed code blocks

try{

} catch () {

} finally{
    
}

*/

// example:

try {
    let num = 3;
    let result = num.toUpperCase(); // error
    console.log(result)
} catch (error) {
    console.log("An error occurred: ", error.message)
} finally {
 console.log("This code block run always.")
}

// solution

try {
    let num = "a";
    let result = num.toUpperCase(); // error
    console.log(result)
} catch (error) {
    console.log("An error occurred: ", error.message)
} finally {
 console.log("This code block run always.")
}
