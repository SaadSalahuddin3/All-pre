var txt1 = document.querySelector(".txt1")
var btn = document.querySelector(".btn")
var box = document.querySelector(".box")

btn.addEventListener("click", function () {
    var a,i
    var t = ""
    a=parseInt(txt1.value)

    for(i=1;i<=a;i++)
    {
        t=t+"<p>"+i+"</p>"
    }

    box.innerHTML=t

})