var img = document.querySelector(".img")
var uname = document.querySelector(".name")
var msg = document.querySelector(".msg")
var btn1 = document.querySelector(".btn1")
var btn2 = document.querySelector(".btn2")

var img1 = ["url('images/01.jpg.jpg')","url('images/02.jpg.jpg')","url('images/03.jpg.jpg')"]
var name1 = ["Cheese Pizza", "Lazzania", "chicken Pizza"]
var msg1 = ["Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore, aliquam nostrum amet, repellendus laborum perspiciatis natus consectetur delectus sapiente hic ut. Rem, unde? Tempora at vel numquam dignissimos id. Odio.", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore, aliquam nostrum amet, repellendus laborum perspiciatis natus consectetur delectus sapiente hic ut. Rem, unde? Tempora at vel numquam dignissimos id. Odio.", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore, aliquam nostrum amet, repellendus laborum perspiciatis natus consectetur delectus sapiente hic ut. Rem, unde? Tempora at vel numquam dignissimos id. Odio."]

var ind = 0
img.style.backgroundImage = img1[ind]
uname.innerText = name1[ind]
msg.innerText = msg1[ind]
btn1.addEventListener("click", () => {            //btn1=next 
    if (ind == 2) {
        ind = -1
    }

    ind++
    img.style.backgroundImage = img1[ind]
    uname.innerText = name1[ind]
    msg.innerText = msg1[ind]
})
btn2.addEventListener("click", () => {            //btn1=next 
    if (ind == 0) {
        ind = 3
    }

    ind--
    img.style.backgroundImage = img1[ind]
    uname.innerText = name1[ind]
    msg.innerText = msg1[ind]
})
