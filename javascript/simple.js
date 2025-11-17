var prin = document.querySelector(".prin")
var time = document.querySelector(".time")
var rate = document.querySelector(".rate")
var btn = document.querySelector(".btn")
var txt1 = document.querySelector("#txt1")

btn.addEventListener("click", function () {
    var a, b, c, d;
    a = parseInt(prin.value)
    b = parseInt(time.value)
    c = parseInt(rate.value)
    d = (a * b * c) / 100
    txt1.value = d

})