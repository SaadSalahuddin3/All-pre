var t=""
class Name
{
    getName()
    {
        this.t=prompt("Enter name")
    }
    getAge()
    {
        this.n=parseInt(prompt("Enter Age"))
    }
    showName()
    {
        console.log(this.t)
    }
    showAge()
    {
        console.log(this.n)
    }
}
var ob=[]


for(i=0;i<=1;i++)
{
    ob.push(new Name())
    ob[i].getName()
    ob[i].getAge()

}
for(i=0;i<=1;i++)
{
    ob[i].showName()
    ob[i].showAge()
}