//Stack
let user1 = "ankit@gmail.com"
let user2 = user1
user2 = "rohal@gmail.com"
console.log(user1)
console.log(user2)
//Heap
let userone = {
    email : "ankit@gmail.com",
    age : 22,
}
let usertwo = userone
usertwo.email="ankitrohal@gmail.com"
console.log(userone)
console.log(usertwo)