function check (x)
{
if(x%2==0)
{
    return true
}
else
{
    return false
}
}
var num = [1,2,3,4,5,6,7,8,9,10]
var t=num.filter((item,index)=>{return check(item)})
console.log(t)