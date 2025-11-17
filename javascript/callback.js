var btn=document.querySelector(".btn")

function disp(x)
{
    console.log("I am in Disp 1")
    x(disp3)
    
}
function disp2(t)
{
    console.log("I am in Disp 2")
    t()
}
function disp3()
{
    console.log("I am in disp 3")
}

btn.addEventListener("click",()=>{
    disp(disp2)
})