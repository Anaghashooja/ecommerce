import React from "react";

// Images
import food from "../IMAGES/food.jpg";
import oil from "../IMAGES/oil.jpg";
import spices from "../IMAGES/spices.jpg";
import instant from "../IMAGES/instant.png";
import milk from "../IMAGES/milk.png";
import snacks from "../IMAGES/snacks.png";
import beverages from "../IMAGES/beverages.png";
import personal from "../IMAGES/personals.png";
import health from "../IMAGES/health.png";
import household from "../IMAGES/household.png";
import Mobilecategory from "./Mobilecategory";

export type Category = {
  name: string;
  image: string;
  active?: boolean;
  id?: string;
};

export const categories: Category[] = [
  { id: "food-grains", name: "Food Grains", image: food },
  { id: "edible-oils", name: "Edible Oils", image: oil },
  { id: "spices", name: "Spices", image: spices },
  { id: "instant-foods", name: "Instant Foods", image: instant },
  { id: "milk-products", name: "Milk Products", image: milk },
  { id: "snacks", name: "Snacks", image: snacks },
  { id: "beverages", name: "Beverages", image: beverages },
  { id: "personal-care", name: "Personal Care", image: personal },
  { id: "health-care", name: "Health Care", image: health },
  { id: "household", name: "Household", image: household },

  // second row (same as Figma)
  { id: "food-grains", name: "Food Grains", image: food },
  { id: "edible-oils", name: "Edible Oils", image: oil },
  { id: "spices", name: "Spices", image: spices },
  { id: "instant-foods", name: "Instant Foods", image: instant },
  { id: "milk-products", name: "Milk Products", image: milk },
  { id: "snacks", name: "Snacks", image: snacks },
  { id: "beverages", name: "Beverages", image: beverages },
  { id: "personal-care", name: "Personal Care", image: personal },
  { id: "health-care", name: "Health Care", image: health },
  { id: "household", name: "Household", image: household },
];

const CategorySection: React.FC = () => {
  return (<><div className="block md:hidden  relative w-full overflow-x-auto z-50  ">
  <Mobilecategory />
</div>


   
    <section 
    className="hidden lg:flex w-full justify-center py-5">
      <div className="w-full max-w-640 px-0 2xl:px-16">

        {/* Title */}
        <div className="flex items-center justify-center gap-2 mb-6 2xl:mb-12">
          <span className="w-5 h-1 bg-[#F4B321]"  />
          <h2 className="font-poppins font-medium text-[24px] leading-9 text-[#070707] 2xl:text-28px 2xl:leading-10.5">
            Category
          </h2>
          <span className="w-5 h-1 bg-[#F4B321]" />
        </div>

        {/* Cards Container */}
        <div className=" rounded-[15px] px-8 py-10">
          <div
            className="
              grid
              grid-cols-10
              gap-x-6
              gap-y-10
              2xl:grid-cols-10
              xl:grid-cols-8
              lg:grid-cols-6
              md:grid-cols-5
              sm:grid-cols-3
            "
          >
            {categories.map((item, index) => (
              <div
                key={index}
                className="
                  w-36.25
                  h-47
                  bg-[#FEF7E9]
                  rounded-[15px]
                  flex
                  flex-col
                  items-center
                  justify-start
                  transition
                  font-normal
                  hover:shadow-md
                  hover:-translate-y-1
                "
              >
                {/* Image */}
                <div className="w-33 h-33 rounded-xl overflow-hidden mt-2 mb-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Text */}
                <p className="font-poppins text-[18px] leading-6.75 text-[#7C7C7C] text-center px-2 text-lg">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section></>
  );
};

export default CategorySection