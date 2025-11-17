var num1 = document.querySelector("#num1")
var num2 = document.querySelector("#num2")
var num3 = document.querySelector("#num3")
var btn = document.querySelector("#btn")

btn.addEventListener("click", function () {
    var a,b;
    a=parseInt(num1.value)
    b=parseInt(num2.value)
    if(a>b)
    {
        num3.value=a
    }
    else
    {
        num3.value=b
    }
})