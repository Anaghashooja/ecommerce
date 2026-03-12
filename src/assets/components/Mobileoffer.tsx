import React from "react";
import pulsesImg from "../IMAGES/pulse.png";
import riceImg from "../IMAGES/ari.png";

/* ================= TYPES ================= */
type Category = {
  id: number;
  title: string;
  bg: string;
  image: string;
};

type Props = {
  items?: Category[]; // optional → can override per page
};

/* ================= DEFAULT DATA ================= */
const defaultCategories: Category[] = [
  {
    id: 1,
    title: "Pulses",
    bg: "#FFC39C",
    image: pulsesImg,
  },
  {
    id: 2,
    title: "Rice",
    bg: "rgba(3,137,16,0.56)",
    image: riceImg,
  },
];

/* ================= COMPONENT ================= */
const CategoryScroller: React.FC<Props> = ({ items }) => {
  // 🔑 use passed data OR fallback to default
  const categories = items ?? defaultCategories;

  return (
     <div className="md:hidden  
    bg-[url('src/assets/IMAGES/mobilebg.png')]
    bg-repeat
    bg-size-[180px_180px]
    md:bg-none
  ">
    <div className="px-4 mt-6">
      <div className="flex gap-4 overflow-x-auto no-scrollbar">
        {categories.map((item) => (
          <div
            key={item.id}
            className="min-w-60 h-26.25 rounded-[18px] flex items-center px-5 gap-4"
            style={{ background: item.bg }}
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-18 h-18 object-contain"
            />

            {/* Text */}
            <p className="text-[20px] font-lato font-semibold text-[#3E423F]">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div></div>
  );
};

export default CategoryScroller;
