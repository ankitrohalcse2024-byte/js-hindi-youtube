// Arrays
const arr1 = [ 2,32,44,5,6,11,3]
//console.log(arr1)
//console.log(arr1[2])

//Arrays-Methods
/*arr1.push(8)
arr1.push(83)
arr1.pop() // delete the last value
arr1.unshift(99) //insert 99 in starting at 0 index
arr1.shift() // remove element at index 0
console.log(arr1.includes(11)) //return true if value exist in array , otherwise give false
console.log(arr1)*/

//Array to String

/*const newarr = arr1.join()
console.log(newarr)
console.log(typeof newarr)*/ // give String (because its chnge its datatype)

// Slice , Splice

/*console.log("A " , arr1)
const mya1 = arr1.slice(1,3); // This method only give selected part
console.log(mya1);
console.log("B " , arr1)

const mya2 = arr1.splice(1,3) // This methods cut the selected part from the original array
console.log("C " , arr1)
console.log(mya2)*/

//arr.push(arr1)=use for adding one array into another
//arr = arr1.concat(arr2)=use to merge two array forming a single array with separate array's element
//arr = [...arr1,...arr2,...arr3]//this method merge multiple of arrays
 let arrr = [ 4 , 5, [31 ,9] , [3 , 56 , [22 ,20 ,21] , 7 ,11]]
 let real_arr = arrr.flat(Infinity)
 console.log(real_arr) //give array with separate elements

//Array.from("Ankit")//this gives us a array with separate element or a , n , k , i, t.......

