//objects constructor
//Object.create()
//object literal
const mySym = Symbol("key1")

const jsUser = {
    name : "Ankit",
    "full name" : "Ankit Rohal",
    age : 18 ,
    //mySym : "MyKey1", //type is String
    [mySym] : "MyKey",   
    location : "jani khurd",
    email : "ankit@gmail.com",
}
/*console.log(jsUser.email)
console.log(jsUser["email"]) //keys are act as string
console.log(jsUser["full name"]) //it can't be accessable with (.full name)
console.log(typeof jsUser[mySym])*/ 

/*Object.freeze(jsUser) // by using this , we can't do any chnge in above object
jsUser.age = 21
console.log(jsUser)*/

/*jsUser.greeting = function(){
    console.log(`Hello JS User , I am ${this["full name"]}`)
}
console.log(jsUser.greeting())*/

//part-2

//singleton object
//const tinderUser = new Object()

//non-singleton object
const tinderUsers = {}
tinderUsers.id = "123ab"
tinderUsers.name = "ankit"
tinderUsers.isLoggedIn = true
//console.log(tinderUsers)
//console.log(Object.keys(tinderUsers)) //its keys in array
//console.log(Object.values(tinderUsers)) //its values in array

/*const regularUser = {
    email:"ankitjii@gmail.com",
    fullname:{
        userfullname:{
            firstname:"Ankit",
            lastname:"Rohal",
        }
    }
}

console.log(regularUser.fullname)
console.log(regularUser.fullname.userfullname.firstname)*/

//Merging of two objects
const obj1 = {1:"a",2:"b"}
const obj2 = {3:"c",4:"d"}

/*const obj3 = {obj1 , obj2} // give both obj in one object with separate identity
const obj4 = Object.assign(obj1 , obj2) // it give single object by combination of both object
console.log(obj3)
console.log(obj4)*/
const obj5 = {...obj1 , ...obj2}
console.log(obj5)

//aray k andrr bht saare objects

const users = [
    {
     id:1,
     name:"ankit"   
    },
    {
        id:2,
        name:"abhas"
    }
]

