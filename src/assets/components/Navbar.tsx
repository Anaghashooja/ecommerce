import logo from "../IMAGES/mandilogo.png";
import cartIcon from "../IMAGES/iconsax-bag-2.png";
import TopBar from "./mobiletopbar";
import { useState } from "react";
import SearchOverlay from "./Search";
import bottleoil from "../IMAGES/bottleoil.png";
import canoil from "../IMAGES/canoil.png";
import smlbtl from "../IMAGES/smlbtl.png";
import CartSidebar from "./CartSidebar";
import SelectDeliveryAddress from "./Deliveryaddress";
 
const initialRecentSearches = [
  { name: "Cooking oil", image: canoil },
  { name: "Mustard oil", image: bottleoil },
  { name: "Olive oil", image: smlbtl },
];
export type Address = {
  id: string;
  flat: string;
  floor?: string;
  area: string;
  landmark?: string;
  name: string;
  phone: string;
};


export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");

  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("edible-oils");
  const [recentSearches, setRecentSearches] = useState(
    initialRecentSearches
  );
const [showFilters, setShowFilters] = useState(false);
const [cartOpen, setCartOpen] = useState(false);
const [cartView, setCartView] = useState<"cart" | "address">("cart");
const [addAddressOpen, setAddAddressOpen] = useState(false);
const [addresses, setAddresses] = useState<Address[]>([]);




  return (<>{/* ================= MOBILE TOP BAR ( < 768px ) ================= */}
      
      <div className="md:hidden  
    bg-[url('src/assets/IMAGES/mobilebg.png')]
    bg-repeat
    bg-size-[180px_180px]
    md:bg-none
  ">
        
        <TopBar
          logoSrc={logo}
          searchPlaceholder="Products"
          onNotificationClick={() => console.log("Notification")}
          onFilterClick={() => console.log("Filter")}
        />
      </div>
    <header className="hidden md:block w-full bg-white">
      <div className="max-w-700 mx-auto flex items-center h-[109.7px] px-16.75 lg:h-24 md:h-21 md:px-5 xl:px-12 lg:px-8 2xl:h-30">


        {/* LEFT – Logo & Company Name */}
       <div className="flex items-start gap-0 w-[195.54px] h-[64.33px] shrink-0 lg:w-42.5 md:w-37.5">
  <img
    src={logo}
    alt="Company Logo"
    className="h-15.75 w-12.5 object-contain lg:h-13.5 lg:w-10.5 md:h-11.5 md:w-9"
  />

  <div className="leading-4.5 pt-3.75 md:pt-2.5">
    <p className="text-[14px] font-bold text-[#070707] md:text-[13px]">
      THALAMBUR
    </p>
    <p className="text-[14px] font-bold text-[#070707] md:text-[13px]">
      MALIGAI MANDI
    </p>
  </div>
</div>


        {/* CENTER – Search (takes remaining space) */}
        <div className="flex-1 px-6 lg:px-4 md:px-3">
          <div className="max-w-258.5 mx-auto 2xl:max-w-300 xl:max-w-225 lg:max-w-180 md:max-w-full">
            <div className="flex items-center h-13.75 bg-[#E0F4E2] rounded-[7px] px-4 gap-3 lg:h-12 md:h-11 md:px-3">

              {/* Left Search Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4.5 h-4.5 text-[#038910] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>

              {/* Input */}
             <input
  type="text"
  placeholder="Products"
  readOnly
  onClick={() => {
    setCartOpen(false);
    setShowFilters(false);   // 🔍 search mode
    setSearchOpen(true);
  }}
  className="flex-1 bg-transparent outline-none text-[14px] cursor-pointer"
/>

 

              {/* Right Sliders Icon (Figma matched) */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18.5"
                height="17.58"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#191616"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 cursor-pointer hover:stroke-[#038910]"
                onClick={() => {
    setShowFilters(true);    // 🎛️ filter mode
    setSearchOpen(true);
    setCartOpen(false);
              }}
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <circle cx="9" cy="6" r="2" />

                <line x1="4" y1="12" x2="20" y2="12" />
                <circle cx="15" cy="12" r="2" />

                <line x1="4" y1="18" x2="20" y2="18" />
                <circle cx="11" cy="18" r="2" />
              </svg>

            </div>


          </div>
        </div>

        {/* RIGHT – Account + Cart (forced to end) */}
        <div className="flex items-center gap-6 shrink-0 ml-auto lg:gap-4 md:gap-3">

          {/* Account */}
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="font-roboto text-[15px] font-medium md:text-[14px]">
              Account
            </span>
            <span className="text-xs">▼</span>
          </div>

          {/* Cart */}
         <button
  onClick={() => setCartOpen(true)}
  className="flex items-center gap-5 h-12.5 w-32.75 px-4 bg-[#038910] rounded-[10px] text-white"
>
  <img
    src={cartIcon}
    alt="Cart"
    className="w-6 h-6 brightness-0 invert"
  />
  <div className="flex flex-col text-[14px] md:text-[13px] leading-6.25 font-roboto font-medium">
    <span>3 Items</span>
    <span>₹ 150</span>
  </div>
</button>


        </div>

      </div>

      <SearchOverlay
  open={searchOpen}
  onClose={() => {
    setSearchOpen(false);
    setShowFilters(false); // reset on close
  }}
  recentSearches={recentSearches}
   onClearRecent={() => setRecentSearches([])}
    searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
    categories={[
          { id: "all", name: "All", count: "" },
          { id: "edible-oils", name: "Edible Oils", count: 30 },
          { id: "snacks", name: "Snacks", count: 20 },
          { id: "milk-products", name: "Milk Products", count: 40 },
          { id: "beverages", name: "Beverages", count: 30 },
          { id: "personal-care", name: "Personal Care", count: 25 },
          { id: "health-care", name: "Health Care", count: 15 },
          { id: "household", name: "Household", count: 10 },
          { id: "spices-masala", name: "Spices & Masala", count: 10 },
          { id: "aot", name: "All Other Items", count: 50 },
        ]}
  products={[]} // safe to keep empty (you use local data in EdibleOilSection)
  selectedCategory={selectedCategory}
  showFilters={showFilters}
/>
{cartOpen && (
  <div
     className="
    fixed inset-0 z-[60]
    flex justify-end
    bg-black/40 backdrop-blur-[20px]
     
  "
    onClick={() => setCartOpen(false)}
  >
  {cartOpen =="cart" &&  !addAddressOpen &&(
  <svg
    width="31"
    height="31"
    viewBox="0 0 31 31"
    className="
      absolute
      top-[15px]
      right-[110px]
      z-[100]
      hidden md:block
    "
    onClick={(e) => e.stopPropagation()}
  >
    <rect
      x="15.0649"
      width="21.3052"
      height="21.3052"
      transform="rotate(45 15.0649 0)"
      fill="white"
    />
  </svg>
)}
{cartOpen == "address" && !addAddressOpen && (
  <svg
    width="31"
    height="31"
    viewBox="0 0 31 31"
    className="
      absolute
      top-[15px]
      right-[110px]
      z-[100]
      hidden md:block
    "
    onClick={(e) => e.stopPropagation()}
  >
    <rect
      x="15.0649"
      width="21.3052"
      height="21.3052"
      transform="rotate(45 15.0649 0)"
      fill="white"
    />
  </svg>
)}


    <div  
      onClick={(e) => e.stopPropagation()}
      className="relative z-[70]"
    >
    {cartView === "cart" && (
        <CartSidebar onCheckout={() => setCartView("address")} />
      )}

      {cartView === "address" && (
  <SelectDeliveryAddress
    onBack={() => setCartView("cart")}
      addresses={addresses}
     onAddAddress={(newAddress) =>
      setAddresses((prev) => [...prev, newAddress])
      
    } addAddressOpen={addAddressOpen}
     setAddAddressOpen={setAddAddressOpen}
  />
)}


    </div>
  </div>
)}

    </header>
    </>
  );
}