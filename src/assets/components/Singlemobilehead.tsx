import { useState } from "react";

type Props = {
  name: string;
  brand: string;
  price: number;
  discount?: number; // percentage
};

const MobileProductMeta = ({ name, brand, price, discount }: Props) => {
  const [qty, setQty] = useState(1);

  return (
    <div className="w-full px-4 pt-5 pb-6 bg-grey-100 rounded-t-[20px] space-y-5">
      {/* TITLE ROW */}
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-poppins font-medium text-[#333] leading-[18px]">
          {name}
        </h1>

        <button className="w-[42px] h-[42px] bg-white rounded-full flex items-center justify-center shadow">
          ❤️
        </button>
      </div>

      {/* BRAND */}
      <p className="text-[14px] font-poppins font-medium text-[#333]">
        Brand : {brand}
      </p>

      {/* PRICE + QTY */}
      <div className="flex items-center justify-between">
        {/* PRICE */}
        <div className="flex items-end gap-3">
          <span className="text-[30px] font-lato font-black text-[#038910] leading-none">
            ₹{price}
          </span>

          {discount && (
            <span className="text-[15px] font-inter font-semibold text-[#333]">
              {discount}% Off
            </span>
          )}
        </div>

        {/* QTY CONTROLLER */}
        <div className="flex items-center bg-white rounded-lg p-1">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="w-[42px] h-[42px] bg-[#F3F3F3] rounded-lg flex items-center justify-center text-[20px]"
          >
            −
          </button>

          <span className="w-[42px] text-center font-lato font-semibold text-[18px] text-[#181725]">
            {qty}
          </span>

          <button
            onClick={() => setQty(qty + 1)}
            className="w-[42px] h-[42px] bg-[#F3F3F3] rounded-lg flex items-center justify-center text-[20px] text-[#038910]"
          >
            +
          </button>
        </div>
      </div>
      {/* ✅ DISCOUNT NOTE (FIGMA MATCH) */}
      {discount && (
        <p className="px-[20px] text-[14px] font-roboto leading-[16px] text-[#888888]">
          Note: The mentioned discount value is calculated in the product price
          and displayed.
        </p>
      )}
    </div>
  );
};

export default MobileProductMeta;
