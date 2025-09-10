
// promise is one javascript object, used to handle asynchronized operation.
// we can create promise by using new keyword.
// it will take one callback function there it will take two parameters(resolve,reject)
// for handling the resolve we need .then() block and for handling reject we need .catch() block.

// promise having three states (pending,fulfilled,rejected)

let p = new Promise((resolve,reject)=>{
    let studied = false

    if(studied){
        resolve("I will give mock on 15th sept")
    }
    else{
        reject("I will not give the mock because i am not prepared")
    }
})

console.log(p)
 
p
.then((data)=>{
    console.log(data)
})
.catch((error)=>{
    console.log(error)
})
.finally(console.log("I am finally block"))



let p1 = new Promise((resolve,reject)=>{
    // resolve("i am guru")
    reject("i am murali")
})

p1
.then((d)=>{
    console.log(d)
})
.catch((c)=>{
    console.log(c)
})
