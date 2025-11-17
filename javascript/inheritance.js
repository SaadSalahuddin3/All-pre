var btn=document.querySelector(".btn")

class Fisrt
{
    disp1()
    {
        console.log("Im in class First")
    }
    
    
}
class Second extends Fisrt
{
    disp2()
    {
        console.log("Im in class Second")
    }
}

class Third extends Second
{
    disp3()
    {
        console.log("Im in class Third")
    }
}

btn.addEventListener("click",()=>{
    var ob=new Third()
    ob.disp1()
    ob.disp2()
    ob.disp3()
})