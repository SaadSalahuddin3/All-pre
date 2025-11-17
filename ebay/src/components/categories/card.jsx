
import { card } from "../data/data"
import style1 from "./style1.module.css"
export default function CARD(props) {
    return (
        <>
            <div className={style1.box}>
                <div className={style1.innerbox} >
                    <img src={props.img} alt="" />
                    <h3>{props.title}</h3>
                </div>
            </div>
        </>
    )
}