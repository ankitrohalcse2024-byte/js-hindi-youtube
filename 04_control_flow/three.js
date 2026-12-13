// for of --- for string & array
// [" " , " " , " "] string inside array
// [ {}, {}, {}] object inside array
/*const arr = [ 1 ,2 ,4 , 6, 44, 2]
for (const el of arr) {
    console.log("i = " , el)
}*/
//Maps
const map = new Map();
map.set('IN' , 'India')
map.set('Fr','France')
map.set('Ja' ,'Japan')
console.log(map)
for(let [el , value] of map){
    console.log(el , ':-' , value)
}

