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

var ob=new Number()
var ob2=new Number()

ob.getNumber()
ob2.getNumber()
ob.showNumber()
ob2.showNumber()