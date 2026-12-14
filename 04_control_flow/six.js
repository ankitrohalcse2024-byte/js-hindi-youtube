     //Filter
const myNums = [ 1 ,4 ,2 ,4 ,5 ,6 ,7 ,4 ,9]
const val = myNums.filter( (el) => (el > 4))
console.log(val)//here,we don't use scope that's why we don't use return keyword
//above this filter method is different from for each method because it return value
           //For-each
/*const coding = [ "js" , "java" , "ruby" , "c"]
const item = coding.forEach((value) => {
    console.log(value)
    return value
})
console.log(item);*/
//above this for each method , it don't return  
//Another way of working like filter methods
/*const newNums = []
myNums.forEach((num) => {
    if(num > 4){
        newNums.push(num)
    }
}) 
console.log(newNums)*/
       //Map()
const myNumbers = [ 1 ,2 , 3, 4, 5, 33, 22, 11, 12]
const newNumbers = myNumbers.map((num) => num +10)
console.log(newNumbers)
       //chainig
const vall = [ 2,3, 4, 5, 11, 33, 7, 5, 54, 22, 16]
const values = vall.map((num) => num * 10).map((num) => num+1).filter((num) => num > 100)
console.log(values)


 