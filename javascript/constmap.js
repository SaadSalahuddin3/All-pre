var t1=document.querySelector(".t1")
var t2=document.querySelector(".t2")
var t3=document.querySelector(".t3")
var content=document.querySelector("#content")
var btn1=document.querySelector(".btn1")
var btn2=document.querySelector(".btn2")

function Employee(x,y,z)
{
    this.salary=x
    this.name=y
    this.age=z
}
ob=[]
btn1.addEventListener("click",()=>{
ob.push(new Employee(t1.value,t2.value,t3.value))
t1.value=""
t2.value=""
t3.value=""
})
btn2.addEventListener("click",()=>{
    // ob.forEach((item,index) => console.log(index+"\t"+item.salary+"\t"+item.name+"\t"+item.age))

   var t= ob.map( (item,index) =>  `<tr>
            <td>${index+1}</td>
            <td>${item.name}</td>
            <td>${item.age}</td>
            <td>${item.salary}</td>
        </tr>`).join("")
    content.innerHTML=t
})