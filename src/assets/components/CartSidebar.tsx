import React from "react";
import canoil from "../IMAGES/canoil.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

type CartItem = {
  id: string;
  name: string;
  qtyText: string;
  price: number;
  image: string;
  quantity: number;
  
};
type CartSidebarProps = {
  onCheckout: () => void;
};

 

const CartSidebar: React.FC<CartSidebarProps> = ({ onCheckout }) => {
     const [items, setItems] = useState<CartItem[]>([
      {id: "1",
      name: "Sonali Cooking Oil",
      qtyText: "1 L",
      price: 150,
      image: canoil,
      quantity: 1, // ✅ FIXED
    },
     {
      id: "2",
      name: "Sonali Cooking Oil",
      qtyText: "1 L",
      price: 150,
      image: canoil,
      quantity: 1, // ✅ FIXED
    },
     {
      id: "3",
      name: "Sonali Cooking Oil",
      qtyText: "1 L",
      price: 150,
      image: canoil,
      quantity: 1, // ✅ FIXED
    },
     {
      id: "4",
      name: "Sonali Cooking Oil",
      qtyText: "1 L",
      price: 150,
      image: canoil,
      quantity: 1, // ✅ FIXED
    },
     {
      id: "5",
      name: "Sonali Cooking Oil",
      qtyText: "1 L",
      price: 150,
      image: canoil,
      quantity: 1, // ✅ FIXED
    },
  ]);
  const navigate = useNavigate();
   const onRemoveAll = () => setItems([]);

  const onIncrease = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const onDecrease = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  const onDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  
  return (
    <div className="absolute inset-0 z-[70]">
    {/* Background overlay */}
    <div className="absolute inset-0 bg-black/40 backdrop-blur-[20px]" />

    {/* Right sidebar (same as delivery address) */}
    <div className="absolute right-0 top-[28px] h-[calc(100vh-30px)]">
      <aside
        className="
          w-[490px]
          h-full
          bg-white
          rounded-tl-[10px]
          shadow-lg
          flex
          flex-col
        "
      >
  {/* ================= HEADER ================= */}
<div className="px-4 md:px-5 lg:px-6 pt-4 md:pt-5 pb-4 shrink-0">

  {/* My Cart title */}
 <h3 className="text-[16px] md:text-[18px] font-medium font-poppins text-[#181725]">

    My Cart
  </h3>

  {/* Divider (Vector 12) */}
  <div className="mt-3 h-px w-full bg-[#E6F3E7]" />

  {/* Remove all */}
  <button
    onClick={onRemoveAll}
    className="mt-3 text-[13px] font-medium text-[#FF4D4F] font-poppins hover:underline"
  >
    Remove All
  </button>
</div>

      {/* ================= ITEMS (SCROLL ONLY HERE) ================= */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-4 scrollbar-hide">
        {items.map((item) => (
          <div key={item.id}>
            <div className="flex gap-3">
              <img
                src={item.image}
                alt={item.name}
                 className="
    w-[60px] h-[80px]
    md:w-[70px] md:h-[90px]
    lg:w-[80px] lg:h-[100px]
    object-contain
  "
/>

              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between">
                  <div>
                    <h4 className="text-[13px] md:text-[14px] font-medium text-[#181725]">

                      {item.name}
                    </h4>
                    <p className="text-[11px] md:text-xs text-[#7C7C7C]">

                      {item.qtyText}
                    </p>
                   <p className="mt-1 text-[13px] md:text-sm font-semibold">

                      ₹{item.price}
                    </p>
                  </div>

                  <button
  onClick={() => onDelete?.(item.id)}
  className="w-[35px] h-[35px] flex items-center justify-center"
>
  <svg
    width="35"
    height="35"
    viewBox="0 0 35 35"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="35" height="35" rx="10" fill="#FFD8D6" />
    <mask
      id={`delete-mask-${item.id}`}
      maskUnits="userSpaceOnUse"
      x="8"
      y="8"
      width="19"
      height="19"
    >
      <path d="M26.5 8.5H8.5V26.5H26.5V8.5Z" fill="white" />
    </mask>
    <g mask={`url(#delete-mask-${item.id})`}>
      <path
        d="M24.25 12.9854C21.7525 12.7379 19.24 12.6104 16.735 12.6104C15.25 12.6104 13.765 12.6854 12.28 12.8354L10.75 12.9854"
        stroke="#FF3B30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.875 12.2275L15.04 11.245C15.16 10.5325 15.25 10 16.5175 10H18.4825C19.75 10 19.8475 10.5625 19.96 11.2525L20.125 12.2275"
        stroke="#FF3B30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.9073 25.0005H15.0923C12.9998 25.0005 12.9323 24.0855 12.8498 22.908L12.3623 15.3555"
        stroke="#FF3B30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.6379 15.3555L22.1504 22.908"
        stroke="#FF3B30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.2476 20.875H18.7451"
        stroke="#FF3B30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.1147 17.875H19.3747"
        stroke="#FF3B30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.625 17.875H16.2475"
        stroke="#FF3B30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
</button>

                </div>

                <div className="flex justify-end items-center gap-2 mt-2">
                  <button
                    onClick={() => onDecrease?.(item.id)}
                    className="w-[28px] h-[28px] bg-[#F3F3F3] rounded"
                  >
                    −
                  </button>

                  <span className="text-sm font-medium">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => onIncrease?.(item.id)}
                    className="w-[28px] h-[28px] bg-[#F3F3F3] rounded text-[#53B175]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="h-px bg-[#E6F3E7] mt-4" />
          </div>
        ))}
      </div>

  {/* ================= INVOICE + CHECKOUT (FIXED) ================= */}
<div className="px-4 md:px-5 lg:px-6 pt-4 pb-3 border-t shrink-0">

  {/* Invoice title */}
  <h4 className="text-[16px] font-semibold font-lato text-[#181725] mb-3">
    Invoice
  </h4>

  {/* Invoice rows */}
  <div className="space-y-2 text-[13px] md:text-[14px] font-poppins">

    <div className="flex justify-between">
      <span className="text-[#7C7C7C]">
        Item Total <span className="text-[#13B13A] font-medium">5</span>
      </span>
      <span className="font-semibold text-[#070707]">₹12.99</span>
    </div>

    <div className="flex justify-between">
      <span className="text-[#7C7C7C]">Packing</span>
      <span className="font-semibold text-[#070707]">₹1</span>
    </div>

    <div className="flex justify-between">
      <span className="text-[#7C7C7C]">Partner Tip Amount</span>
      <span className="font-semibold text-[#070707]">₹2</span>
    </div>

    <div className="flex justify-between">
      <span className="text-[#7C7C7C]">Partner Delivery Fee</span>
      <span className="font-semibold text-[#070707]">₹2</span>
    </div>

    <div className="flex justify-between">
      <span className="text-[#4288F2]">Eatsie Cash Discount</span>
      <span className="font-semibold text-[#4288F2]">-₹1</span>
    </div>
  </div>

 
{/* You saved banner */}
<div className="mt-4">
 <div
  className="
    relative
    w-full
    h-[40px]
    md:h-[43px]
    max-w-full
    md:max-w-[402px]
    mx-auto
    rounded-[14px]
    overflow-hidden
  "
>

    {/* Background + zig-zag */}
    <svg
      viewBox="0 0 402 43"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
    >
      <path
        d="M0 6H402V33C402 38.5228 397.523 43 392 43H10C4.47716 43 0 38.5228 0 33V6Z"
        fill="#13B13A"
      />

      <g clipPath="url(#clip)">
        {Array.from({ length: 44 }).map((_, i) => (
          <rect
            key={i}
            x={-8.27 + i * 9.7}
            y="6.36"
            width="9"
            height="9"
            rx="2"
            transform={`rotate(-45 ${-8.27 + i * 9.7} 6.36)`}
            fill="#13B03A"
          />
        ))}
      </g>

      <defs>
        <clipPath id="clip">
          <rect width="402" height="13" />
        </clipPath>
      </defs>
    </svg>

    {/* Left decoration */}
    <div className="absolute left-[14px] top-1/2 -translate-y-1/2">
      <svg width="56" height="29" viewBox="0 0 56 29" fill="none">
        <rect x="55.6421" y="2.8515" width="16" height="3.72651" transform="rotate(139.924 55.6421 2.8515)" fill="#59CD75"/>
        <rect x="23.061" y="10.9999" width="10" height="3.51927" transform="rotate(60.4238 23.061 10.9999)" fill="#70FF93"/>
        <rect x="50.1245" y="19.9999" width="7.95471" height="4.14942" transform="rotate(83.6798 50.1245 19.9999)" fill="#00DF37"/>
        <rect x="7.66455" y="4.06732" width="7.95471" height="2.97987" transform="rotate(133.927 7.66455 4.06732)" fill="#A7FFBD"/>
      </svg>
    </div>

    {/* Right decoration (mirrored) */}
    <div className="absolute right-[14px] top-1/2 -translate-y-1/2 scale-x-[-1]">
      <svg width="56" height="29" viewBox="0 0 56 29" fill="none">
        <rect x="55.6421" y="2.8515" width="16" height="3.72651" transform="rotate(139.924 55.6421 2.8515)" fill="#59CD75"/>
        <rect x="23.061" y="10.9999" width="10" height="3.51927" transform="rotate(60.4238 23.061 10.9999)" fill="#70FF93"/>
        <rect x="50.1245" y="19.9999" width="7.95471" height="4.14942" transform="rotate(83.6798 50.1245 19.9999)" fill="#00DF37"/>
        <rect x="7.66455" y="4.06732" width="7.95471" height="2.97987" transform="rotate(133.927 7.66455 4.06732)" fill="#A7FFBD"/>
      </svg>
    </div>

    {/* Center text */}
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="text-[13px] md:text-[15px] text-white font-medium font-poppins">

        You Saved ₹2 On This Order
      </span>
    </div>
  </div>
</div>



  {/* Checkout button */}
  <button
  onClick={onCheckout}
  className="
    mt-4
    w-full
    md:max-w-[402px]
    mx-auto
    bg-[#0A8F08]
    text-white
    py-3
    rounded-[14px]
    font-semibold
    flex
    items-center
    justify-between
    px-4
    text-[15px] md:text-[16px]
  "
>
  <span>Total ₹8.99</span>
  <span className="flex items-center gap-1">
    Checkout <span className="text-xl">→</span>
  </span>
</button>

</div>


    </aside>
    </div>
    </div>  
  );
};

export default CartSidebar;
