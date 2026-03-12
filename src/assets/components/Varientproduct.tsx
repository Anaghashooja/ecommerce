import { type Product } from "./Product";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ProductVariantPopup from "./ProductVarientPopup";
const ProductCard = ({
  product,
  isFirst,
}: {
  product: Product;
  isFirst?: boolean;
}) => {
  const navigate = useNavigate();
const [openVariant, setOpenVariant] = useState(false);

  return (
    <div
      className=" relative
        w-full
        max-w-[180px]
        md:max-w-[210px]
        xl:w-[237px]
        h-[320px]
        xl:h-[360px]
        rounded-[18px]
        border border-[#F3F3F3]
        bg-white
        flex flex-col
        p-3 xl:p-4
        mx-auto
      "
    >
      <div
        onClick={() => navigate(`/product/${product.id}`, { state: product })}
        className="cursor-pointer"
      >
        <div className="flex flex-col h-full">
          {/* IMAGE */}
          <div className="flex justify-center items-center h-[140px] xl:h-[180px]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full object-contain"
            />
          </div>

          {/* TITLE */}
          <div className="mt-3 flex-1">
            <h3 className="font-poppins text-[14px] xl:text-[16px] font-medium text-[#181725]">
              {product.name}
            </h3>
            <p className="font-roboto text-[12px] xl:text-[14px] text-[#7C7C7C]">
              {product.unit}
            </p>
          </div>

          {/* PRICE & BUTTON */}
          <div className="flex items-center justify-between gap-3 pt-4">
            <div className="flex flex-col">
              <p className="text-[16px] xl:text-[20px] font-bold font-lato text-[#181725]">
                ₹{product.price}
              </p>

              {product.mrp && product.mrp >= product.price && (
                <div className="relative inline-block mt-1">
                  <span className="text-[12px] xl:text-[14px] text-[#B9B9B9] font-lato">
                    ₹{product.mrp}
                  </span>
                  <span className="absolute left-0 top-1/2 w-full h-[1.5px] bg-[#070707] -rotate-[12deg]" />
                </div>
              )}
            </div>

            {/* Button logic */}
            
         {isFirst ? (
  <button
  onClick={(e) => {
    e.stopPropagation();
    setOpenVariant(true);
  }}
  className="w-[110px] h-[40px] bg-[#E6F3E7] border border-[#038910] rounded-[10px] text-[#038910] font-poppins flex flex-col items-center justify-center leading-none"
>
  <span className="text-[14px] font-medium">Add</span>
  <span className="text-[12px]">2 Options</span>
</button>

) : product.hasQty ? (
  <button className="w-[70px] xl:w-[81px] h-[36px] xl:h-[40px] bg-[#038910] rounded-[10px] flex items-center justify-center gap-2 text-white font-bold self-center">
    − 2 +
  </button>
) : (
  <button className="w-[70px] xl:w-[81px] h-[36px] xl:h-[40px] bg-[#E6F3E7] border border-[#038910] rounded-[10px] text-[#038910] font-poppins text-[12px] xl:text-[14px] self-end mb-5">
    Add
  </button>
)}

          </div>
        </div>
      </div>
      <ProductVariantPopup
  open={openVariant}
  onClose={() => setOpenVariant(false)}
  product={product}
/>

    </div>
    
  );
};

export default ProductCard;
