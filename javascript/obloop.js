class Number
{
    getNumber()
    {
        this.n=parseInt(prompt("Enter number"))
    }
    showNumber()
    {
        console.log(this.n)
    }
}
var ob=[]
var i
for(i=0;i<=2;i++)
{
    ob.push(new Number())
    ob[i].getNumber()
}
for(i=0;i<=2;i++)
{
    ob[i].showNumber()
}

console.log("in reverse order")

for(i=2;i>=0;i--)
{
    ob[i].showNumber()
}