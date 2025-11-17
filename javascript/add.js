var txt1=document.querySelector(".txt1")
var txt2=document.querySelector(".txt2")
var txt3=document.querySelector(".txt3")
var btn=document.querySelector(".btn")

btn.addEventListener("click",function(){
    var a,b,c;
    a=parseInt(txt1.value)
    b=parseInt(txt2.value)
    c=a+b
    txt3.value=c
})