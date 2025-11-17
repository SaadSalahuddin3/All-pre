var btn=document.querySelector(".btn")
var box=document.querySelector(".box")

btn.addEventListener("click",function(){
    var a
    var t=""
    for(a=1;a<=5;a++)
    {
        t=t+"<p>"+a+"</p>"
    }
    box.innerHTML=t
})