import { data } from "../collections"
import style from "./ebay.module.css"
import { menu } from "../collections"
export default function Ebay() {
    return (
        <>
            <div className={style.contain}>

                <div className={style.row}>

                    <div className={style.box1}>

                        <p>Hi! <a href="">Sign in</a> Or <a href="">Register</a> </p>
                        <p>Daily Deals</p>
                        <p>Help me</p>
                    </div>

                    <div className={style.box2}>

                        <p>Sell</p>
                        <p>Wacthlist</p>
                        <p>My eBay</p>

                    </div>
                </div>
                
                <div className={style.nav}>
                    <div className={style.logo}></div>
                    <div className={style.shop}>
                        <p>Shop</p>
                        <span>Grocery</span>
                    </div>
                    <div className="search">
                        <input type="search" placeholder=" Search for anything" />
                        <select>
                            {data.map((item,index)=><option key={index}>{item}</option>)}
                        </select>
                    </div>
                   
                    <div className={style.btn}>
                        <button className="btn btn-primary">Search</button>
                    </div>
                    <div className="ad">
                        <p>Advance</p>
                    </div>
                </div>
                <div className={style.Menu}>
                  <ul>
                    {Object.keys(menu).map((item,index)=><li key={index}>{item}</li>)}
                  </ul>
                </div>

            </div>
        </>
    )
}