import style from "./style.module.css"
export default function NAV() {
    return (
        <>
            <div className={style.contain}>
                <div className={style.box1}>
                    <span>HI! <a href="">Sign in</a> or <a href="">Register</a></span>
                    <span>Daily Deals</span>
                    <span>Help & Contact</span>
                </div>
                <div className={style.box2}>
                    <span>Sell</span>
                    <span>Watchlist</span>
                    <span>eBay</span>
                    <ion-icon name="notifications-outline"></ion-icon>
                    <ion-icon name="cart-outline"></ion-icon>
                </div>
            </div>
            
            <div className={style.nav}>
                <div className={style.logo}>
                    {/* <img src="./../../../public/img/logo.png" alt="" /> */}
                </div>
                <div className={style.shop}>
                    <p>Shop By</p>
                    <span>category</span>
                </div>
                <div className={style.search}>
                    <input type="search"  placeholder="Search for anything"/>

                    <div class="btn-group">
                        <button type="button" class="btn btn-danger dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                            All category
                        </button>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="#">Action</a></li>
                            <li><a class="dropdown-item" href="#">Another action</a></li>
                            <li><a class="dropdown-item" href="#">Something else here</a></li>
                            <li><a class="dropdown-item" href="#">Separated link</a></li>
                        </ul>
                    </div>
                <div className="btn">
                    <button  className={style.btn} >Search</button>
                </div>
                <span>Advanced</span>
                </div>
            </div>
        </>
    )
}