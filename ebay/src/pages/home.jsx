import Menu from "../components/menu/menu";
import NAV from "../components/nav/nav";
import Slider from "../components/slider/slider";

export default function Home()
{
    return(
        <>
        <div className="container">
               <NAV/> 
               <Menu/>
               <Slider/>
        </div>
        </>
    )
}