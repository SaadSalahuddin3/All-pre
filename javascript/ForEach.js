var box=document.querySelector(".box")
var ol=document.querySelector(".ol")
//forEach is like a iterator which iterate information from the list 

var Fruit=[" Apple-1","Banana-2","Pineapple-3","Oranges-4"]
Fruit.forEach((item,index)=>{console.log(index+"\t"+item)})

var t=Fruit.map((item,index)=>{return "<li>"+item+"</li>" })
ol.innerHTML=t