

let arr = [10,"HTML", true,[4,9]]

console.log(arr);

// ! map()

// map() method is higherorder array method it is used to traverse the array and perform any operation with all the element of the array

// it will return one new array

// it will take one callback there it will take 3 parameters(element,index,array)

let price = [200,100,30,45,600]

let m = price.map((ele)=>{
    return ele*2
})

console.log(m);

// ! filter()

// it is one highreorder array method, used to traverse the array and check the condition and it will return one array

let num = [10,40,50,80,60]

let fil = num.filter((ele)=>{
    return ele >20
})

console.log(fil);


// ! sort()

//it is used to sort the array into ascending or descending order.
// it will take two parameter in the callback function. 

//firstparameter - secondparameter will give ascending order
//secondparameter - firstparameter will give descending order



// price.forEach((ele)=>{
    
// })



let ar = [10,20,30,40]
console.log(ar.slice(2.0));