var t1 = document.querySelector("#t1")
var t2 = document.querySelector("#t2")
var t3 = document.querySelector("#t3")
var btn = document.querySelector("#btn")


class Data
{
    input()
    {
        this.a = parseInt(t1.value)
        this.b = parseInt(t2.value)
    }

    add()
    {
        this.c=this.a+this.b
    }

    output()
    {
        t3.value=this.c
    }

}
btn.addEventListener("click",()=>{
    var call=new Data
    call.input()
    call.add()
    call.output()
})