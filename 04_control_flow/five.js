//for-each-loop
/*const coding = ["js","ruby","java","py"]
coding.forEach(function(value,index){
    console.log(index,value)
});*/
//using arrow function
/*coding.forEach((value) => {
    console.log(value)
})*/
//Objects inside array
const dd = [
    {
        langName : "java",
        fileNmae : "java"
    },
    {
          langName : "C",
        fileNmae : "C++"   
    },
    {
          langName : "py",
        fileNmae : "Python"
    }
]
dd.forEach((value) => {
    console.log(value.fileNmae)
})

