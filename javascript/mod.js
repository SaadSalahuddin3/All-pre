var txt1=document.querySelector(".txt1")
var txt2=document.querySelector(".txt2")
var btn=document.querySelector(".btn")

btn.addEventListener("click", function(){
    var a,b;
    a=parseInt(txt1.value)

    if(a%2==0)
    {
        txt2.value="The number is even"
    }
    else
    {
        txt2.value="The number is odd"
    }
})