var txt1=document.querySelector(".txt1")
var txt2=document.querySelector(".txt2")
var txt3=document.querySelector(".txt3")
var btn=document.querySelector(".btn")
gsap.from("table tr",{
    stagger:1,
    opacity:0,
    x:"-150%",
    duration:1
})

btn.addEventListener("click",function(){
    var a,b,c;
    a=parseFloat(txt1.value)
    b=parseFloat(txt2.value)
    c=2*3.14*a*b
    txt3.value=c
})