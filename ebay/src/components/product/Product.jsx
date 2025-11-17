import style from "./Product.module.css"
export default function Product(props) {
    return (
        <>

            <div className={style.box}>

                <div className={style.box1}>
                    {/* {props.data.product_images.map((item, index) => 
                        <div className={style.productImage} key={index} style={{"backgroundImage": "url('" + Object.keys(item) + "')" }}>
                          
                    </div>)} */}
                    <div className="carousel slide" id={["slider", props.id].join('')}>
                        <div className="carousel-inner">
                            {props.data.product_images.map((item, index) =>
                                <div className={(index == 0) ? ['carousel-item', 'active'].join(' ') : "carousel-item"} >
                                    <img src={Object.keys(item)} className=" d-block" style={{ "height": "260px", "width": "248px" }} />
                                </div>
                            )}
                        </div>
                        {/* <button className="btn btn-secondary carousel-control-next mt-2" data-bs-target={["#slider", props.id].join('')} data-bs-slide="next" style={{ "height": "20px" }} >
                            <span className="carousel-control-next-icon"></span>
                        </button> */}


                        <div class="carousel-indicators">
                            <button type="button" data-bs-target={["#slider", props.id].join('')} data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                            <button type="button" data-bs-target={["#slider", props.id].join('')} data-bs-slide-to="1" aria-label="Slide 2"></button>
                        </div>
                    </div>


                </div>
                <p>{props.data.product_name}</p>
                <p>{props.data.price}</p>
                <p>{props.data.details}</p>


            </div>
        </>
    )
}