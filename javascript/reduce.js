var btn =document.querySelector(".btn")
var num =[2,4,6]
function sum(t1,t2)
{
   return t2=t2*t1
}
btn.addEventListener("click",()=>
{
     this.t=(num.reduce(sum,1))
    console.log(this.t)

}) 