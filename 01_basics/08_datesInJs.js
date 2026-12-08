//Dates

/*let myDate = new Date()
console.log(myDate)
console.log(myDate.toString())
console.log(myDate.toDateString())
console.log(myDate.toLocaleString())
console.log(typeof myDate)*/

//let createMyDate = new Date(2026 , 5 , 23 , 6 , 30)
let createMyDate = new Date("06-23-2026")
//console.log(createMyDate.toDateString())
//console.log(createMyDate.toLocaleString())
let myTimeStamp = Date.now()
//console.log(myTimeStamp)  // give value in mili sec
//console.log(createMyDate.getTime())
console.log(Math.floor(Date.now()/1000));  

