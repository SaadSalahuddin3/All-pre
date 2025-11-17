var btn = document.querySelector(".btn")
var t1=document.querySelector("#t1")
var t2=document.querySelector("#t2")

class Number
{
    getNumber()
    {
        this.n=parseInt(t1.value)
    }

    showNumber()
    {
        t2.value=this.n
    }
}
btn.addEventListener("click",()=>{
    var ob=new Number()
    ob2=ob
    ob.getNumber()
    ob2.showNumber()
})