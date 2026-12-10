function addition(number1 , number2){ //parameters
    console.log(number1+number2);
}
/*addition(5,6);//arguments
addition(2,"2")
addition("a",5)
addition("3", "b")
addition(5,null)*/

//using rest operator for gettng multiple items to calculation
/*function calculateCartPrice( val1 , val2 , ...num1){
    return num1
}
console.log(calculateCartPrice(200,210,510,250,420,560))*/

const user = {
    username : "ankit",
    price : 6999
}
function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and the price of course is ${anyobject.price}`);
}
//handleObject(user)
handleObject({
    username:"kartik",
    price : 5999
})

const newArray = [100 , 200, 302, 520 ,410 ,852 ,244]
function returnSecondValue(getArray){
    return getArray[1]
}
//console.log(returnSecondValue(newArray));
console.log(returnSecondValue([
    120,250,369,258,159,560,321
]));

