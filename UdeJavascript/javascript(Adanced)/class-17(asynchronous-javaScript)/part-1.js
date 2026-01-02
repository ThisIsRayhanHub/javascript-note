// Introduction to asynchronous JavaScript

// define 3 functions

function first () {
    console.log(1)
}

function second () {
    setTimeout(() => {
        console.log(2)
    }, 0) // web API
}

function third () {
    console.log(3)
}

// call the functions
first() // 1
second() // 2 => timing (continue )
third() // 3

