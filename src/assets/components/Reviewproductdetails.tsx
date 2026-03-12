import { useState } from "react";
import { type Product } from "./Product";
type ProductDetailsPanelProps = {
  product: Product;
};

const variants = ["1L", "2L", "5L", "10L"];

const ProductDetailsPanel = ({ product }: ProductDetailsPanelProps) => {
  const [selectedVariant, setSelectedVariant] = useState("1L");
  const [qty, setQty] = useState(1);

  return (
    <div className="w-full lg:max-w-[760px] font-poppins px-2 sm:px-0">
      {/* Breadcrumb */}
      <p className="text-[12px] sm:text-[13px] text-[#B9B9B9] mb-2">
        Home / Oil / Sonali Cooking Oil
      </p>

      {/* Title */}
      <h1 className="
        text-[24px] sm:text-[30px] lg:text-[35px]
        font-medium text-[#333333]
        leading-[36px] sm:leading-[44px] lg:leading-[52px]
      ">
        Sonali Cooking Oil
      </h1>

      {/* Rating */}
      <div className="mt-2 flex flex-wrap items-center gap-2 sm:gap-3">
        <div className="flex gap-1 text-[#FFC107] text-[16px] sm:text-[18px]">
          {"★★★★★"}
        </div>
        <p className="text-[13px] sm:text-[14px] text-[#333333]">
          5.0 (245 Review)
        </p>
      </div>

      {/* Price */}
      <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">
        <span className="text-[24px] sm:text-[28px] lg:text-[30px] font-semibold text-[#038910]">
          ₹100.99
        </span>

        <span className="relative text-[13px] sm:text-[14px] text-[#949494]">
          ₹200.99
          <span className="absolute left-0 top-1/2 w-full border-t border-[#070707] rotate-[6deg]" />
        </span>

        <span className="rounded-[10px] border border-[#329F6F] bg-[#EBFAF1] px-3 py-1 text-[12px] sm:text-[13px] text-[#329F6F]">
          In Stock
        </span>
      </div>

      {/* Variants */}
      <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
        <span className="text-[14px] font-medium text-[#333333]">
          variants :
        </span>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          {variants.map((v) => (
            <button
              key={v}
              onClick={() => setSelectedVariant(v)}
              className={`
                flex items-center gap-2 rounded-[10px] border px-3 py-2
                ${selectedVariant === v ? "border-[#00A91F]" : "border-[#D1D9E6]"}
              `}
            >
              <span
                className={`
                  h-3 w-3 rounded-full border
                  ${selectedVariant === v ? "bg-[#00A91F] border-[#00A91F]" : "bg-[#D1D9E6] border-[#D1D9E6]"}
                `}
              />
              <span className="text-[14px] sm:text-[15px] font-semibold text-[#333333]">
                {v}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="mt-6 flex items-center gap-4">
        <span className="text-[14px] font-medium text-[#333333]">
          Quantity :
        </span>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="h-[36px] w-[36px] rounded-[9px] bg-[#F3F3F3]"
          >
            −
          </button>

          <span className="text-[16px] sm:text-[18px] font-bold text-[#181725]">
            {qty}
          </span>

          <button
            onClick={() => setQty(qty + 1)}
            className="h-[36px] w-[36px] rounded-[9px] bg-[#F3F3F3] text-[#53B175]"
          >
            +
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
        <button className="h-[48px] sm:h-[50px] w-full sm:w-[180px] rounded-[10px] bg-[#038910] text-white text-[14px] font-medium">
          Add To Cart
        </button>

        <button className="h-[35px] w-[35px] rounded-[10px] bg-[#E6F3E7]">
          ←
        </button>

        <button className="h-[35px] w-[35px] rounded-[10px] bg-[#F0F4FF]">
          ❤
        </button>

        <button className="h-[35px] w-[127px] rounded-[10px] bg-[#FEF7E9] text-[14px] font-medium">
          Compare
        </button>
      </div>
    </div>
  );
};

export default ProductDetailsPanel;
