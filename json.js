
//JSON (javscript object notation) is a lightweight data-interchange format
//that is easy for humans to read and write,and easy for machines to parse and generate

// !advantages of json

// ? human readable:

//json's structure is easy for developers to understand and write.

// ? lightweight:

// json is a minimal format that reduce then size of the data begin.

// ? language-independent

//json can be used with many programming and 

let person = {
    pname:"guru",
    age:20,
    city:"chennai",
    isplayer:true
}

console.log(person)

// ! json.stringify()

//this method is used to convert any javascript object into json

let jsonfile = JSON.stringify(person)

console.log(jsonfile);

console.log(typeof jsonfile);

// ! json.parse()

// this is used to convert any json into javascript object

let ob1 = JSON.parse(jsonfile)

console.log(ob1);


let employee = [
    {
        eid:1,
        ename:"miller",
        sal:6000
    },
    {
        eid:2,
        ename:"scott",
        sal:7000
    },
    {
        eid:3,
        ename:"adam",
        sal:8000
    }
]

console.log(employee)

employee.map((ele)=>{
    console.log(ele)
})

employee.map((ele)=>{
    console.log(ele.ename)
})

employee.map((ele)=>{
    console.log(ele.eid)
})

employee.map((ele)=>{
    console.log(ele.sal)
})

// ! object dis-structure


let student = {
    sid:1001,
    sname:"guru",
    age:10,
    isstudent:true,
    skills:['html','css','js']
}

let {sid,sname,age,isstudent,skills} = student

console.log(sid);


// ! rest parameter

let display = (a,b,...c)=>{

    console.log(a)
    console.log(b)
    console.log(c)
}

display(10,20,30,40,50)

//!  spread operator

let arr1 = [10,20,30]
let arr2 = [40,50,60]
let arr3 = [70,80,90]

let arr4 = [...arr1,...arr2,...arr3]

console.log(arr4);

let arr5 = [1,2,3,4,5,6,7,8,9,11,22,33]

let [a,b,...c] = arr5

console.log(a);
console.log(b);
console.log(c);
 




