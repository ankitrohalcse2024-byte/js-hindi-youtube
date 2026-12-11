/*const user = {
    username : " hitesh",
    price : 888,

    welcomeMessage : function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this)
    }
}
user.welcomeMessage()
user.username = "Ankit" //Here,this denote the value of current context
user.welcomeMessage()
console.log(this) // this give a empty object , because we don't have a globle context*/

/*function chai(){
    let username = "Hitesh"
    console.log(this.username)//show error , bcoz we can't use this. in function
    //it can be usable only in object 
    console.log(username)
}
chai()*/

/*const chai = function (){
    let username = "Hitesh"
    console.log(this.username)//show error , bcoz we can't use this. in function
    //it can be usable only in object 
    console.log(username)
}
chai()*/

//Arrow function
/*const chai = () => {
    let username = "Hitesh"
    console.log(this.username) 
    console.log(username)
}
chai()*/

const addTwo = (num1 , num2) => {
    return num1 + num2
}
console.log(addTwo(5,4))
//Similar to above statements, but called as Implicit Return
//const addThree = (num1 , num2 , num3) => num1 + num2 + num3

//for return object we can do like this in given just below
const addtwo = (num1 , num2) => ({username : "Hiteshji"})
console.log(addtwo())
//console.log(addThree(2,5,6))
//In simple way , we say that if we use curly {} braces then we must use return statement
// If we don't use curly braces {} then we can use simple braces ()


