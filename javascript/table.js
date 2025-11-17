var t1 = document.querySelector(".t1")
var btn = document.querySelector(".btn")
var box = document.querySelector(".box")

btn.addEventListener("click", function () {
    var n = parseInt(t1.value)
    var i
    var t = ""
    for (i = 1; i <= 10; i++) {
        t = t + `<p>${n} x ${i} =${n * i} </p>`
    }
    box.innerHTML = t
})