var sell=document.querySelector(".txt1")
var cost=document.querySelector(".txt2")
var txt3=document.querySelector(".txt3")
var txt4=document.querySelector(".txt4")
var btn=document.querySelector(".btn")

btn.addEventListener("click",function(){
    var a,b,c;
    a=parseInt(sell.value)
    b=parseInt(cost.value)
    if(a>b)
    {
        c=a-b
        txt3.value="Profit "
        txt4.value=c
    }
    else
    {
        c=b-a
        txt3.value="Loss "
        txt4.value=c
    }
})