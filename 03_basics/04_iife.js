//Function way --- named iife
(function chai (){
    console.log("Heloo")
})();
//Arrow-function way
( () => {
    console.log("Hellojiii")
})();
//Here, this is special case in which we can use semi-colon
//Another example
( (name) => {
    console.log(`${name}`)
})("Ankit");
 