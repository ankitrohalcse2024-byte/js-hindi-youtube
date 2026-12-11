/*let a = 300
if(true){
    let a = 450
    const b = 540
    console.log("INNER: " , a)
}
console.log(a)*/

/*function one (){
    const username = "hitesh"
    function two(){
        const website = "youtube"
        console.log(username)
    }
    console.log(username)
    two()
}
one()*/

if(true){
    const username = "hitesh"
    if(username == "hitesh"){
        const website = " youtube"
        console.log(username + website)
    }
   // console.log(website)//show error can't accessable
   console.log(username)
}
//console.log(username)//can't be execute necause can't be accessable 

// *******************interesting****************

console.log(addone(5))
function addone(num){
    return num +  1
}

//addtwo()--it's show error bcoz it is declared in below
const addtwo = function(num){
    return num + 2
}
console.log(addtwo(4))
//addtwo()--//it can't show error bcoz it is variable 