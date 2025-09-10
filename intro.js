


console.log("external javascript")

//  How to Declare Variable

let sname

sname = "manish"

console.log(sname)

let age = 21

console.log(age)

age = 22

console.log(age);

// let sname

//! in let keyword re-declaration is not possible.


///! var keyword

var ismarried

ismarried = false

console.log(ismarried);

//!        const

//when we want to take constant value that we don't want to change we have to use const keyword.

const aadharNo = 120385492832

console.log(aadharNo);

//aadharNo = 293494923023

//consol.log(aadharNo)


//!  Datatypes

// 1.Primitive       2.Non-Primitive


//!  Primitive Datatypes

let phno = 1234567890

console.log(phno);

//todo : typeof operator is used to know the variable. 

console.log(typeof phno);

let salary = 25000.50
console.log(salary)
console.log(typeof salary)


//! 2. Boolean

let isstudent = true
console.log(isstudent);
console.log(typeof isstudent);


//!   3.  string 

let city = "chennai"
let state = "tamilnadu"
let country = "India"

console.log(typeof city);
console.log(typeof state);
console.log(typeof country);



//!   4. undefined

//variable declared but not initialized is called undefined

let courseName 

console.log(courseName);
console.log(typeof courseName);

//!  5. null

let bonus = null;
console.log(bonus);
console.log(typeof bonus);

//!   6. bigint

let largeNum = 2n

console.log(largeNum);
console.log(typeof largeNum);


//!  2.  NON Primitive Database

//  array , function , object

//!  1. array


let arr = [ 20 , "html" ,true,undefined]

console.log(arr);

//!  2. function 

function add()
{
    console.log("i am add function");
}

add()

///!  variable hosting 

console.log(snama)  //todo---->  undefined

var snama = "guru"

console.log(snama);


// console.log(phna);     //todo---->  Error

// let phna = 954848349093

// console.log(phna);



// ! var - global scope , let and const - local scope

{
    var a=10
    let b=20
    const c=30
    console.log(a,b,c)
}
console.log(a)  // exicuted because var is global scope
console.log(b)  // error
console.log(c)  // error
