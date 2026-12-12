//if
//  === (here we data with it type)
//if-else (if for true and else for false)
//Block-scope(variable that is define in block with let , const that is can't be accessible outside the block)
            //nested is-else
/*if(...){
++++++
}else if (***){
+++++++
}else if (***){
+++++
}else if (***){
++++
}else(---){
++++++++
}*/
             //switch
/*switch(key){
case val:
    break;
    case val:
        break;
        default:
            break;
}*/
// for empty string = value is false
//for empty array = value is true
//falsy value ---  0, -0, null , undefined , NaN , ""
//truthy value --- "0",'false'," ",[],{},fucntion(){}
        //for empty object checking
/*const emptyObj = {}
if(Object.keys(emptyObj).length === 0){
    console.log("object is empty");
}*/
               //In Console
        /*false == 0 (true)
        false == ''(true)
        0 == '' (true)*/
     //Nullish Coalescing operator (??): null undefined
let val1;
val1 = 2 ?? 5
console.log(val1);
let val2;
val2 = null ?? 4
console.log(val2)
let val3;
val3 = undefined ?? 9
console.log(val3)
              //Terniary operator
const tea = 651
tea >= 500 ? console.log("yes, u may") : console.log("no , u can't");


