var txt1 = document.querySelector(".txt1")
var box = document.querySelector(".box")
var box2 = document.querySelector(".box2")
var btn = document.querySelector(".btn")

btn.addEventListener("click", function () {
    var a, i
    
    t = ""
    a = parseInt(txt1.value)
    for (i = a; i >= 1; i--) {
        t = t + "<p>"+i+"</p>"
    }
    box2.innerHTML = t
})
