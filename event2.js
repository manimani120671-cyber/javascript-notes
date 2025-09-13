

let btn = document.querySelector(".btn")

console.log(btn);

btn.addEventListener("click", () => {
    alert("i am event listener")
})

let header = document.querySelector("header")
console.log(header);

header.addEventListener("mouseover", () => {
     header.style.backgroundColor = "chartreuse"
     header.style.color = "solid black"

})

header.addEventListener("mouseleave", () => {
     header.style.backgroundColor = "antiquewhite"

     header.style.color = "black"
     
})

let a1 = () => {
    console.log("i am a1 funtion");
} 
let a2 = () => {
    console.log("i am a2 funtion");
} 
let btn3 = document.querySelector(".btn3")
console.log(btn3);

btn3.addEventListener("click", () => {
    console.log("i am click event");
})


btn3.addEventListener("click", () => {
    console.log("i am click event 2");
})

////////!  Keyboard Events


let input = document.querySelector("#inp1")

input.addEventListener("keydown", () =>{
    console.log("key is pressed");
    
})

input.addEventListener("keyup", (e) => {
    console.log("key is up");
    
    let output = document.querySelector(".output") 
    console.log(output);
    
    output.innerHTML=`<h2>${e.target.value}</h2>`
    
})