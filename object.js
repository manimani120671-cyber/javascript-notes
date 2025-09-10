

let student = {
    sid:101,
    sname:"santhano",
    isPlayer:true,
    skills:['java','html','css'],
    work : ()=>{
        console.log("eat sleep repeat")
    },
    address : {
        city:"chennai",
        pincode:631209
    }

}

console.log(student)

// ! how to access

console.log(student.sname);
console.log(student.skills);
console.log(student.skills[2]);

student.work() //function 

console.log(student.address.city); 



let employee = {
    eid:1001,
    ename:"santhano",
    salary:20000,
    location:"chennai"
}

console.log(employee.ename);

// ! how to modify

employee.eid = 1002,

console.log(employee);

// ! how to add

employee.phNo = 9876543201

console.log(employee);

// ! how to delete

delete employee.salary

console.log(employee);

// ! methods

// ! 1. object.key()

//it will return the keys in the form of array.

let player = {
    playerName : "rohit",
    age:35,
    team:"india"
}


let keys = Object.keys(player)

console.log(keys);

// ! 2. object.values()

let value = Object.values(player)

console.log(value)

// !3.object.entries()

//it will return one nested array where all the key and value pair will be stored in separate array.

let key_value = Object.entries(player)

console.log(key_value);

// !4.object.freeze()

let ob1 = {
    obname:"pen",
    color:"red"
}
console.log(ob1);

Object.freeze(ob1);

ob1.color = "black"  // we can't modify
ob1.price = 20  // we can't add
delete ob1.color  // we can't delete

console.log(ob1);

// ! 5. object.isfrozen()

console.log(Object.isFrozen(ob1));   //true
console.log(Object.isFrozen(player));  //false

//! 6. object.seal()
// it is also similar to object.freeze() method,here we can't add or delete any element but here we can modify the element
let ob2 = {
    obname : "notebook",
    price : 300
}
console.log(ob2);
Object.seal(ob2)
ob2.color = "red"//we can't add
delete ob2.price//we can't delete
ob2.price = 500;//! we can modify

//! 7.object.isSealed()
// it is used t0 check object is sealed or not. 
console.log(Object.isSealed(ob2));//true
console.log(Object.isSealed(player));//false

//!8. object.assign()
// it is used to combine two or more than two object and it will return one new object

let person = {
    personName : "rakesh",
    age : 30 
}
let address = {
    city : "Chennai",
    country : "india"
}
let combinedOB = Object.assign({},person,address)
console.log(combinedOB);
 
//!9.hasOwnProperty()
// it is used to check the given property is present or not
console.log(address.hasOwnProperty("city"));
console.log(address.hasOwnProperty("pincode"));









