// ! Name Function

function display(){
    console.log("I am display function");
    
}
display()

// ! function with parameters
function add(a,b){
    console.log('the addition of ${a} and ${b} is ${a+b} ');
    
}
add(2,8)
add(20,10)

// !function with return keyword
function sub(a,b){
    return a-b;
}
let res=sub(50,20)
console.log(res);
console.log(sub(40,20));


// !
let a =function(){
    console.log("I am anonymous function");
    
}
a()
 
//! arrow function

let arrow=()=>
{
    console.log("i am arrow function");
    
}

arrow()

//! nested function

let outer=()=>{
    console.log("I am outer Function")

    let inner=()=>{
        console.log("I am Inner Function")
    }
    inner()
}

outer()

// Lexical Scopping

//in nested function inner function can access all the properties of outer function but the outer function can't access the property of inner function ,this is called Lexical Scopping.

let parent=()=>{
    let x=10

    let child=()=>{
        let y=20
        console.log(x);
        console.log(y);
    };
    child()
};

parent()

//!  Higher order function and callback Function ****

// any function that takes another function as parameter is called higher order function.
//todo   the function we are sending to the higher order function as parameter is called callback function.


let hof = (a) => {
  console.log("I am higher order function");
  a();
};

hof(() => {
  console.log("I am callback function");
});


//IIFE (Immediate Invoke Function Expression)

(function() {

  console.log("I am iife Function");
})();