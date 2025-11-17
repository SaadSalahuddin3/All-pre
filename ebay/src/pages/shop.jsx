
import { shirt } from "../components/data/data";
import NAV from "../components/nav/nav";
import Product from "../components/product/Product";
import ProductPage from "./productPage";
import style from "./shop.module.css"
export default function Shop() {
    return (
        <>
        
            <NAV />
            <div className={style.container}>

                <div className={style.col1}>

                </div>
                <div className={style.col2}>
                    <h1>Featured</h1>
                    <div className={style.imagebox}>

                    </div>
                    <div className={style.content}>
                        <a href="" style={{ "fontSize": "20px", "color": "black" }}>The StreetWear you need </a>
                        <h4>Statement Style verified By our experts</h4>

                    </div>
                    <div className={style.category1}>
                      {/* {shirt.map((item,index)=><Productslider img={item.images} brand={item.brand}/>)} */}
                     {shirt.map((item,index)=> <Product key={index} data={item} id={index}/>)}
                     {shirt.map((item,index)=> <ProductPage key={index} data={item} id={index}/>)}
                    </div>

                </div>
            </div>
        </>
    )
}