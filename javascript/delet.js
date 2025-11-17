var title=document.querySelector(".title")
var data=["apple","banan","watermelon","pineapple"]

function display()
{
    var t=data.map((item,index)=>`<li class="item">
    ${item}-
    <button onclick="add(${index})"> delet </button>
    </li>`)
    title.innerHTML=t
}
function add(index)
{
    console.log(data)
    data.splice(index,1)
    console.log(data)
    display()
}