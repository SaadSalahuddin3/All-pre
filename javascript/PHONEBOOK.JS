var search = document.querySelector(".search")
var searchBtn = document.querySelector(".searchBtn")
var naam = document.querySelector(".name")
var number = document.querySelector(".number")
var email = document.querySelector(".email")
var addBtn = document.querySelector(".addBtn")
var showBtn = document.querySelector(".showBtn")
var content = document.querySelector(".content")

function contact(x, y, z) 
{
    this.n = x
    this.num = y
    this.em = z
}

ob = []
addBtn.addEventListener("click",()=>{
    ob.push(new contact(naam.value,number.value,email.value))
    naam.value=""
    number.value=""
    email.value=""
})
function display()
{
    var t= ob.map( (item,index) =>  `<tr>
            <td>${index+1}</td>
            <td>${item.n}</td>
            <td>${item.num}</td>
            <td>${item.em}</td>
            <td> <button onclick="delet(${index})"class="deletbtn">delet</button> </td>
        </tr>`).join("")
    content.innerHTML=t
}
showBtn.addEventListener("click",()=>{
    display()
})

function delet(del)
{
    
    confirm("delet")
    ob.splice(del,1)
    display()
}
searchBtn.addEventListener("click",()=>{
    a=search.value
    if(t==a)
    {

    }

})

