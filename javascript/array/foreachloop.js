var box = document.querySelector(".box")
var Fruits=["Apple","Banana","Grapes","Oranges","watermelon"]
// Fruits.forEach((Items)=>{console.log(Items)})

var t=Fruits.map((item)=>{ return `<li>${item}</li>` })

box.innerHTML=t