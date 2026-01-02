
// 2.  Getting and Setting Dates and Times

// a) Geting parts of a Date

const date = new Date();
console.log(date)

console.log("Get the year: ", date.getFullYear()) // 2025
console.log("Get the month:  ", date.getMonth()) // november = 11th [January = 0]
console.log("The day is:  ", date.getDate());
console.log("The hour is: ", date.getHours()) // 0-23


// b) setting the date

const myDate =  new Date();
myDate.setFullYear(2027);
myDate.setMonth(5);
myDate.setDate(15)
myDate.setHours(14, 45, 30)
console.log(myDate)