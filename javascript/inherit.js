var t1 = document.querySelector(".t1")
var t2 = document.querySelector(".t2")
var t3 = document.querySelector(".t3")
var btn = document.querySelector(".btn")

class First {
    input() 
    {
        this.n = parseInt(t1.value)
        this.m = parseInt(t2.value)
    }
}

class Second extends First {
    Add() 
    {
        this.t = this.n + this.m
        t3.innerText = this.t
        console.log(this.t)
    }
}
btn.addEventListener("click", () => {
    var ob = new Second
    ob.input()
    ob.Add()
})