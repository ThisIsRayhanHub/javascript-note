// Understanding Promises: Resolve and Reject
// a promise represents a value, may be available now, in future, or never
// prending: inital state
// fulfilled: operation completed successfully (resolve)
// rejected: operation failed (reject)

// practical example:

// creating a new promise

const myPromise = new Promise((resolve, reject) => {
        const success = true; // intial state

        if (success) {
            // console.log("The task completed successfully!")
            resolve("The task completed successfully!")
        } else {
            reject("Massion failed!")
        }
})

// handling promises using then() and catch()

myPromise.then((message) => {
console.log(message)
}).catch((error) => {
    console.error(error)
})