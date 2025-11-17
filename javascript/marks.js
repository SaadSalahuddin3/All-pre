var m1 = document.querySelector("#m1")
var m2 = document.querySelector("#m2")
var m3 = document.querySelector("#m3")
var m4 = document.querySelector("#m4")
var m5 = document.querySelector("#m5")
var m6 = document.querySelector("#m6")
var m7 = document.querySelector("#m7")
var btn = document.querySelector(".btn")
var btn2=document.querySelector(".btn2")

// btn.addEventListener("click",function(){
//     alert("clicked")
// })

btn.addEventListener("click", function () {
    var a, b, c, d, e;
    a = parseInt(m1.value)
    b = parseInt(m2.value)
    c = parseInt(m3.value)
    d = parseInt(m4.value)
    e = parseInt(m5.value)

    t = a + b + c + d + e
    p = t / 5
        
    m6.value = t
})

btn2.addEventListener("click", function(){
    var a, b, c, d, e;
    a = parseInt(m1.value)
    b = parseInt(m2.value)
    c = parseInt(m3.value)
    d = parseInt(m4.value)
    e = parseInt(m5.value)

    t = a + b + c + d + e
    p = t / 5
        
    m7.value = p
})