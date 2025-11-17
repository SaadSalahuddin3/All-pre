var t1=document.querySelector("#t1")
var t2=document.querySelector("#t2")
var t3=document.querySelector("#t3")
var btn=document.querySelector("#btn")

var t=""

class Add
{
    getName()
    {
        this.t=(t1.value)
    }

    getAge()
    {
        this.n=parseInt(t2.value)

    }
    
    show()
    {
        // console.log(this.t+"\t"+this.n)
        return this.t
    }
    show2()
    {
        return this.n
    }

}

var ob=[]   

btn.addEventListener("click",()=>
{
    var tmp = new Add()
    tmp.getName()
    tmp.getAge()
    ob.push(tmp)
    display()
})

function display()
{
    console.clear()
    // ob.forEach( (item) => item.show())
    var t=ob.map( item => { return "<li>"+i
    tem.show()+" - "+item.show2()+"</li>" } )
    t3.innerHTML=t
}