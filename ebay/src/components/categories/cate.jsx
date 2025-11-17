import CARD from "./card"
import style from "./style.module.css"


export default function CATE() {

     var card = [
        { "pic": "img/card1.jpg", "title": "Parts & accesories" },
        { "pic": "img/card2.jpg", "title": "Clothing" },
        { "pic": "img/card3.jpg", "title": "Pre-loved luxery" },
        { "pic": "img/card4.jpg", "title": "Sneaker" },
        { "pic": "img/card5.jpg", "title": "Watches" },
        { "pic": "img/card6.jpg", "title": "HandBags" },
        { "pic": "img/card7.jpg", "title": "Start Selling" },
    ]

    // var category=new Set()
    // var [data,setData]=useState([])
    // function getCategories()
    // {
    //         var temp=[]
    //         card.forEach((item)=>category.add(item.category))
    //         category.forEach((item)=>temp.push(item))
    //         setData(temp)
    // }

    // useEffect(()=>{
    //     getCategories()
    // },[])

    return (
        <>
            <div className={style.box1}>
                <div className="head">
                    <h3>Explore Popular Categories</h3>
                </div>
                <div className="see">
                    <h3>see all</h3>
                </div>
            </div>
            <div className={style.box2}>
                {card.map((item, index) => <CARD img={item.pic} title={item.title} />)}



            </div>
        </>
    )
}