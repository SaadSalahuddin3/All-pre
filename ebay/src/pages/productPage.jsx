import NAV from "../components/nav/nav";
import style from "./productpage.module.css"
export default function ProductPage(props) {
    var product = props.data
    return (
        <>
            <NAV />

            <div className={style.contain}>
                <div className={style.box1}>
                    <div className={style.imgbox}>
                        <div className="carousel">
                            <div className="carousel-inner">
                                {}
                                <div className="carousel-item">
                                    <img src={Object.keys(product.product_images[0])} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={style.box2}>
                    <h3> {product.product_name} </h3>
                    <h4> {product.price}</h4>
                    <h3>{product.details}</h3>
                </div>
            </div>
        </>
    )
}