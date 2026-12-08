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

console.log("A " , arr1)
const mya1 = arr1.slice(1,3); // This method only give selected part
console.log(mya1);
console.log("B " , arr1)

const mya2 = arr1.splice(1,3) // This methods cut the selected part from the original array
console.log("C " , arr1)
console.log(mya2)
 