import Deals from "./components/today deals/deal";
import Home from "./pages/home";
import ProductPage from "./pages/productPage";
import Shop from "./pages/shop";

export default function App()
{
  var data={
    "": 0,
    "product_name": "PHOTO PRINT SHIRT",
    "link": "https://www.zara.com/in/en/photo-print-shirt-p05881524.html",
    "product_images": [{'https://static.zara.net/photos///2023/I/0/2/p/5881/524/250/2/w/448/5881524250_1_1_1.jpg?ts=1692188872047': 'Image 0 of PHOTO PRINT SHIRT from Zara'}, {'https://static.zara.net/photos///2023/I/0/2/p/5881/524/250/2/w/448/5881524250_2_1_1.jpg?ts=1692188872256': 'Image 1 of PHOTO PRINT SHIRT from Zara'}],
    "price": "₹ 3,290.00",
    "details": "Relaxed-fit shirt with a collar and long sleeves with buttoned cuffs. Contrast print on the front. Button-up front."
  }
  return(
    <>
    <ProductPage data={data}/>
    {/* <Deals/> */}
    {/* <Shop/> */}
    {/* <Home/> */}
    </>
  )
}