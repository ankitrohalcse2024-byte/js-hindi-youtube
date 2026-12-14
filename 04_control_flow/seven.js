      //reduce
 const nums = [ 2 , 3 ,4 ,5 ,1]
 /*const mynums = nums.reduce(function (acc,curr){
      console.log(`acc value is ${acc} and curr is ${curr}`);
      return acc + curr
 }, 0)*/
 const mynums = nums.reduce( (acc,curr) => (acc+curr),0)
 console.log(mynums)
      //ex-shopping cart total
const shoppingCart =[
      {
             item : "java-course",
             price : 5999
      },
      {
             item : "AI- Course",
             price : 9999
      },
      {
             item : "Python-course",
             price : 7999
      },
      {
             item : "javascript-course",
             price : 4999
      }
]
const priceToPay = shoppingCart.reduce( (total,item) => (total+item.price) ,0)
console.log(priceToPay)