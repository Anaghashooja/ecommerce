import CategorySection from "../components/Category";
 import {dailyFreshProducts} from "../components/Product"
import BannerComponent from "../components/hero";
import Navbar from "../components/Navbar";
 import ProductShelf from "../components/Product";
import PromoCards from "../components/Promocards";
import WhyShop from "../components/Whyshop";
import SpecialOffers from "../components/SpecislOffer";
import FooterPart from "../components/Footer";
import AllProductsMobile from "../components/AllProductsMobile";
import { allproducts, bestselling, recentlyviewed } from "../components/Mobileproductlist";
import CategoryScroller from "../components/Mobileoffer";
import MobileBottomNav from "../components/Bottomnav";
import SearchOverlay from "../components/Search";
 import { useState } from "react";
 
  
function Home() {
  return (<>
    <div >
    <div className="hidden md:block">
      <Navbar />
    <BannerComponent />
    <WhyShop/>
    <CategorySection/> 
    <PromoCards/>

    <ProductShelf
  title="Daily Fresh"
  products={dailyFreshProducts}
/>
<ProductShelf
  title="Flash sale"
  products={dailyFreshProducts}
/>
<SpecialOffers/>
<ProductShelf
  title="Best Selling"
  products={dailyFreshProducts}
/>
<ProductShelf
  title="Most Popular"
  products={dailyFreshProducts}
/>
<FooterPart/></div>
 <div className="block md:hidden bg-[url('/src/assets/IMAGES/mobilebg.png')] bg-gray-100
    bg-repeat 
    bg-size-[90px_90px]
    md:bg-none">
      <div className="pb-24">
  <Navbar />
    <BannerComponent />
       {/* SEARCH OVERLAY */}
      
    <WhyShop/>
    <CategorySection/> 
    <PromoCards/>
        {" "}
        <AllProductsMobile title="All Products" products={allproducts} />
          <AllProductsMobile title="Best Selling" products={bestselling} />
          <CategoryScroller />
          <AllProductsMobile title="Recently Viewed" products={recentlyviewed} />
          </div>
          <MobileBottomNav></MobileBottomNav>
      </div>
    </div></>
  )
}

export default Home
