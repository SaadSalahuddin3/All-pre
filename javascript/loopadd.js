var txt1=document.querySelector(".txt1")
var txt2=document.querySelector(".txt2")
var box=document.querySelector(".box")
var btn=document.querySelector(".btn")

btn.addEventListener("click",function(){
    var a,i
    var s=0
    a=parseInt(txt1.value)
    var t=""
    for(i=1;i<=a;i++)
    {
        t=t+"<p>"+i+"</p>"
        s=s+i
    }
    box.innerHTML=t
    txt2.value=s
})