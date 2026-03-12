
 
import CategorySidebar from '../components/CategorySidebar'
import EdibleOilSection from '../components/Edibleoilsection'
import { useState } from 'react'

import FooterPart from '../components/Footer'

import Navbar from '../components/Navbar'
  
  function ProductVarient() {
    const [selectedCategory, setSelectedCategory] = useState("edible-oils");
    return (<div className="hidden md:block">
      <div><Navbar/>
      <div className="max-w-[1600px] mx-auto px-[20px]">
        <div className="flex gap-[44px]">
          <CategorySidebar  selectedCategory={selectedCategory}
  onSelectCategory={setSelectedCategory}/>
          <EdibleOilSection selectedCategory={selectedCategory} />
        </div>
      </div>
      <FooterPart/> </div></div>
      
    )
  }
  
  export default ProductVarient