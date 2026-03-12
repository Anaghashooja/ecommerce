import React from "react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import oil from "../IMAGES/oil.jpg";
import chickenmasala from "../IMAGES/chicken masala.jpg";
 

export type Product = {
  id: number;
  name: string;
  unit: string;
  price: number;
  mrp?: number;
  image: string;
  hasQty?: boolean;
  categoryId?: string;
 
};
export const dailyFreshProducts = [
  {
    id: 1,
    name: "Sunflower Cooking Oil",
    unit: "1L",
    price: 100,
    mrp: 150,
    image: oil,
    hasQty: false,
  },
  {
    id: 2,
    name: "Everest Chicken Masala",
    unit: "100g",
    price: 10,

    image: chickenmasala,
    hasQty: true,
  },
  {
    id: 3,
    name: "Sunflower Cooking Oil",
    unit: "1L",
    price: 100,
    mrp: 150,
    image: oil,
    hasQty: false,
  },
  {
    id: 4,
    name: "Everest Chicken Masala",
    unit: "100g",
    price: 10,

    image: chickenmasala,
    hasQty: true,
  },
  {
    id: 5,
    name: "Sunflower Cooking Oil",
    unit: "1L",
    price: 100,
    mrp: 150,
    image: oil,
    hasQty: false,
  },
  {
    id: 6,
    name: "Everest Chicken Masala",
    unit: "100g",
    price: 10,

    image: chickenmasala,
    hasQty: true,
  },
  {
    id: 7,
    name: "Sunflower Cooking Oil",
    unit: "1L",
    price: 100,
    mrp: 150,
    image:oil,
    hasQty: false,
  },
  {
    id: 8,
    name: "Everest Chicken Masala",
    unit: "100g",
    price: 10,

    image: chickenmasala,
    hasQty: true,
  },
];

type ProductShelfProps = {
  title: string; // 🔑 only this changes across pages
  products: Product[];
};

const ProductShelf: React.FC<ProductShelfProps> = ({ title, products }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  return (
    <>
     

      <section className="hidden md:block w-full justify-center py-12">
        <div className="w-full max-w-640 lg:max-w-5xl xl:max-w-360 2xl:max-w-600 2xl:px-2 mt-0 px-4 relative">
          {/* ================= HEADER ================= */}
          <div className="flex items-center justify-between mb-8">
            {/* TITLE */}
            <div className="flex items-center justify-center w-full gap-2">
              <span className="w-5 h-1 bg-[#F4B321]" />
              <h2 className="text-2xl font-medium text-[#070707] lg:text-xl xl:text-2xl font-poppins">
                {title}
              </h2>
              <span className="w-5 h-1 bg-[#F4B321]" />
            </div>

            {/* VIEW ALL */}
            <button className="flex items-center justify-center px-5 h-10 bg-[#F4B321] text-white rounded-lg text-sm font-medium" onClick={()=>navigate("/varient",{state:{title,products,},})}>
              View All
            </button>
          </div>

          {/* ================= PRODUCT LIST ================= */}
          <div className="relative">
            <button
              onClick={scrollLeft}
              className="
    absolute left-2 top-1/2 -translate-y-1/2 z-20
    w-8.75 h-8.75
     xl:w-8.75 xl:h-8.75
    2xl:w-10.5 2xl:h-10.5
    bg-white
    border border-[#038910]
    rounded-[10px]
    shadow-[4px_6px_10px_rgba(0,0,0,0.15)]
    flex items-center justify-center
  "
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15 18L9 12L15 6"
                  stroke="#038910"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* SCROLL AREA */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-4 scroll-smooth no-scrollbar"
            >
              {products.map((item) => (
                <div
                  key={item.id}
                  className="min-w-59.75 max-w-59.75 bg-white border-2 border-[#F3F3F3] rounded-[18px] p-4 flex flex-col xl:min-w-59.75 xl:max-w-59.75 2xl:min-w-75 2xl:max-w-100
  
     "
                >
                  {/* IMAGE */}
                  <div className="h-38.75 flex items-center justify-center mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full object-contain rounded-[23px]"
                    />
                  </div>

                  {/* NAME */}
                  <p className="text-[16px] font-medium text-[#181725] font-poppins">
                    {item.name}
                  </p>
                  <span className="text-[14px] text-[#7C7C7C] font-roboto">
                    {item.unit}
                  </span>

                  {/* PRICE + ACTION */}
                  <div className="mt-auto flex items-end justify-between gap-4 pt-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <p className="text-[20px] font-bold font-lato text-[#181725]">
                        ₹{item.price}
                      </p>
                      {item.mrp && item.mrp > item.price && (
                        <div className="relative inline-block mt-1">
                          <span className="text-[14px] text-[#B9B9B9] font-lato">
                            ₹{item.mrp}
                          </span>

                          {/* Diagonal strike line */}
                          <span
                            className="
        absolute left-0 top-1/2
        w-full h-[1.5px]
        bg-[#070707]
        -rotate-150
        
      "
                          />
                        </div>
                      )}
                    </div>

                    {item.hasQty ? (
                      <button className="w-20.5 h-10 bg-[#038910] rounded-lg text-white font-bold flex items-center justify-center leading-none gap-2">
                        <span>−</span>
                        <span>2</span>
                        <span>+</span>
                      </button>
                    ) : (
                      <button className="w-20.5 h-10 bg-[#E6F3E7] border border-[#038910] rounded-lg text-[#038910] font-medium flex items-center justify-center">
                        Add
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={scrollRight}
              className="
    absolute right-2 top-1/2 -translate-y-1/2 z-20
    w-8.75 h-8.75
     xl:w-8.75 xl:h-8.75
    2xl:w-10.5 2xl:h-10.5
    bg-white
    border border-[#038910]
    rounded-[10px]
    shadow-[ -4px_6px_10px_rgba(0,0,0,0.15)]
    flex items-center justify-center
  "
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                className="rotate-180"
              >
                <path
                  d="M15 18L9 12L15 6"
                  stroke="#038910"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* RIGHT GRADIENT */}
            <div className="absolute top-0 right-0 w-23 h-full bg-linear-to-l from-white to-transparent pointer-events-none" />
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductShelf;
