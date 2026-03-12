import { useState } from "react";

type MobileProductImageProps = {
  images: string[];
};

const MobileProductImage = ({ images }: MobileProductImageProps) => {
  const [active, setActive] = useState(0);

  if (!images?.length) return null;

  return (
    <div className="relative w-full bg-white rounded-b-[20px] overflow-hidden">
      {/* IMAGE AREA */}
      <div className="relative flex items-center justify-center h-[300px]">
        {/* blurred shadow */}
        <img
          src={images[active]}
          className="absolute w-[250px] opacity-50 blur-2xl"
          alt=""
        />

        {/* main image */}
        <img
          src={images[active]}
          className="relative z-10 max-h-[220px] object-contain"
          alt="product"
        />
      </div>

      {/* DOT INDICATORS */}
       <div className="flex justify-center gap-2 mt-2">
    <span className="w-2 h-1 rounded-full bg-[#E2CC9B]" />
    <span className="w-4 h-1 rounded-full bg-[#F4B321]" />
    <span className="w-2 h-1 rounded-full bg-[#E2CC9B]" />
  </div>
    </div>
  );
};

export default MobileProductImage;
