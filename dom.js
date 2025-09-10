
// ! how to target elements

// ? by id

let logo = document.getElementById("h")

console.log(logo)

// ? by classname

let card2 = document.getElementsByClassName("card")

console.log(card2)

let secondcard = card2[1]

console.log(secondcard)

let btn = document.getElementsByClassName("btn")

console.log(btn)

// ? by tagname

let lists = document.getElementsByTagName("li")

console.log(lists[2])

// ? qeuryselector()

let logo2 = document.querySelector("#h")

console.log(logo2)

let card1 = document.querySelector(".card")

console.log(card1)

let list = document.querySelector("li")

console.log(list)

let c = document.querySelectorAll(".card")

console.log(c[1])

// ! how to get or set content inside element

let cardss = document.getElementsByClassName("card")

console.log(cardss[1].innerText)
console.log(cardss[1].innerHTML)


console.log(cardss[2])

cardss[2].innerHTML = "<h1> i am js file </h1>"
cardss[2].innerHTML = "<h1> hi </h1>"

// ! how to add css in js

let items = document.getElementsByTagName("li")

console.log(items)

let about = items [1]

console.log(about)

about.style.color = "red"

about.style.textDecoration = "underline"

// ! how to add and remove class

let firstccard = document.querySelector(".card")

console.log(firstccard.classList)

firstccard.classList.add("dark")

console.log(firstccard.classList)

console.log(firstccard)

firstccard.classList.remove("dark")


// ! how to create any element

let div = document.createElement("div")

div.classList.add("circle")

// cardss[2].prepend(div)
// cardss[2].append(div)
// cardss[2].after(div)
cardss[2].before(div)

// ? task

let footer = document.createElement("div")

div.classList.add("footer")

footer.innerText = " dom task 2025"


let main = document.querySelector("main")

console.log(main)

main.after(footer)




