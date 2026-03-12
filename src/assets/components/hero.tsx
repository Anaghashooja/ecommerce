import React from "react";
import vegImg from "../IMAGES/veg.png";
import leafImg from "../IMAGES/leaf.png";

interface HeroBannerProps {
  title?: string;
  subtitle?: string;
  discountLabel?: string;
  ctaText?: string;
  imageSrc?: string;

  className?: string;
}

const HeroBanner: React.FC<HeroBannerProps> = ({
  title = "Best Offer For You",

  discountLabel = "15% Discount",
  ctaText = "Shop Now",
  imageSrc = "src/assets/IMAGES/hero.png", // export from Figma
}) => {
  return (<>
     <section className="hidden md:flex w-full justify-center border-0 outline-0">
      {/* Outer page container to mimic 1920px artboard */}
      <div className="w-full max-w-550 px-2 border-0">
        {/* Banner */}
        <div
          className="
    relative
    mx-auto
    h-80
    max-w-403.5
    rounded-[10px]
    bg-[#AD0822]
    overflow-hidden
    border-0
    outline-0
    isolate
     lg:h-75
    md:h-65   2xl:max-w-640
    xl:max-w-360
    lg:max-w-5xl


     
  "
        >
          <svg
            width="235"
            height="253"
            viewBox="0 0 235 253"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="
    absolute
     
   right-0
   top-0
     
    pointer-events-none
    z-1
   "
          >
            <path
              d="M138.703 252.271L234.584 128.463L234.896 0.471939L108.914 -4.57764e-05L-0.000152588 156.39L138.703 252.271Z"
              fill="white"
              fill-opacity="0.1"
            />
          </svg>
          <svg
            width="235"
            height="253"
            viewBox="0 0 235 253"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className=" absolute top-18.75"
          >
            <path
              d="M96.194 0L0.312252 123.808L0 251.799L125.982 252.271L234.897 95.8817L96.194 0Z"
              fill="white"
              fill-opacity="0.1"
            />
          </svg>

          {/* Left content */}
          {/* Content block (Figma matched) */}
          {/* Group 37326 – Content */}
          <div
            className="
    absolute
    left-[319.52px]
    top-[100.62px]
    w-107
    h-[181.37px]
    text-white
    z-20
    font-['Poppins']
     xl:left-60
    lg:left-35
    md:left-15
xl:top-22.5
    lg:top-20
    md:top-15
     lg:w-90
    md:w-75
    
  "
          >
            {/* Title */}
            <h1
              className="
    absolute
    top-0
    left-0
    w-107
    h-18
    font-['Poppins']
    font-semibold
    tracking [0px]
    text-[48px]
    leading-18
    whitespace-nowrap
     lg:w-90
    md:w-75
    xl:text-[42px]
    lg:text-[36px]
    md:text-[28px]
     xl:leading-15
    lg:leading-12
    md:leading-9

  "
            >
              {title}
            </h1>

            {/* Discount Row */}
            {/* Group 37325 */}
            <div
              className="
    absolute
    left-[2.23px]
    top-[74.57px]
    w-51.75
    h-10.5
    flex
    items-center
     md:top-16
      md:w-47.5
  "
            >
              {/* Left line */}
              <span className="w-[1.97px] h-[41.6px] bg-white" />

              {/* Text */}
              <span
                className="
    mx-2  
      font-['Poppins']
      font-semibold
      text-[27.83px]
  whitespace-nowrap
    
       leading-[27.83px]
  tracking-[0px]
  lg:text-[24px]
    md:text-[20px]
 lg:leading-6
    md:leading-5
    "
              >
                {discountLabel}
              </span>

              {/* Right line */}
              <span className="w-[1.97px] h-[41.6px] bg-white" />
            </div>

            {/* Shop Now Button */}
            <button
              className="
    absolute
    left-[2.23px]
    top-[136.37px]
    w-26
    h-11.25
    bg-white
    rounded-[10px]
    flex
    items-center
    justify-center
    font-['Roboto']
    text-[14px]
    font-medium
    text-[#070707]
    -z-30
    border
    border-white outline-0
    shadow-none  md:text-[13px]
     lg:leading-6
    md:leading-5     md:w-24  md:h-10


  "
            >
              {ctaText}
            </button>
          </div>

          {/* Right image */}
          <div className="absolute -bottom-px left-[73%] translate-x-[-50%] z-5  xl:left-[70%]
    lg:left-[68%]
    md:left-[65%]
">
            {/* Vector 9 – right angled shape (Figma matched) */}

            {/* white platform under fruits */}
            <svg
              width="699"
              height="125"
              viewBox="0 0 699 125"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M136.417 0L0 123.985L698.786 124.1L541.913 0H136.417Z"
                fill="white"
              />
            </svg>

            {imageSrc && (
              <img
                src={imageSrc}
                alt="Offer visual"
                className="absolute bottom-4.5 left-1/2 -translate-x-1/2 h-52.5 object-contain drop-shadow-2xl  xl:h-47.5
    lg:h-42.5
    md:h-37.5"
              />
            )}
          </div>
        </div>
      </div>
    </section>
   <div className="w-full font-poppins px-3 mt-3 md:hidden   ">
  {/* Card */}
  <div
    className="
      relative
      h-35 sm:h-37.75
      w-full
      rounded-2xl
      bg-[radial-gradient(72.15%_138.4%_at_27.85%_61.37%,#FFFFFF_0%,#53B175_100%)]
      overflow-hidden
      flex
      items-center
      px-4
    "
  >
    {/* LEFT TEXT */}
    <div className="z-10">
      <p className="text-[18px] sm:text-[20px] font-semibold text-[#2B2B2B] leading-tight">
        FRESH <br /> Vegetables
      </p>
      <p className="text-[13px] sm:text-[14px] text-[#0B8F2F] font-semibold mt-2">
        Get Up To 40% OFF
      </p>
    </div>

    {/* RIGHT VISUAL */}
    <div className="absolute right-4 sm:right-6 top-0 h-full w-[55%]">
      
      {/* Soft green blob */}
      <div
        className="
          absolute
          -right-24 sm:-right-36
          -top-6 sm:-top-8
          h-40 sm:h-50
          w-40 sm:w-50
          blur-2xl
          bg-linear-to-br
          from-[#B7E4C7]
          to-[#52B788]
          opacity-90
        "
      />

      {/* Light streaks */}
      <div className="absolute top-6 left-40 sm:left-25 w-6 sm:w-8 h-14 sm:h-16 bg-white blur-md -rotate-45" />
      <div className="absolute -top-2 left-40 sm:left-44 w-6 sm:w-8 h-36 sm:h-42 bg-white blur-md rotate-56" />

      {/* Floating leaf */}
      <img
        src={leafImg}
        alt="Leaf"
        className="
          absolute
          top-1
          left-32 sm:left-40
          w-56 sm:w-62
          rotate-[-190deg]
        "
      />

      {/* Platform SVG */}
      <svg
        className="absolute top-23.75 sm:top-27.5 right-1"
        width="147"
        height="38"
        viewBox="0 0 147 38"
        fill="none"
      >
        <rect y="5.35803" width="146.989" height="26.8841" fill="#038910" />
        <ellipse cx="73.5961" cy="5.35802" rx="73.3925" ry="5.35802" fill="#8CCBA2" />
        <ellipse cx="73.5961" cy="32.2421" rx="73.3925" ry="5.35802" fill="#038910" />
      </svg>

      {/* Vegetables */}
      <img
        src={vegImg}
        alt="Vegetables"
        className="
          absolute
          bottom-6 sm:bottom-7
          right-5 sm:right-5
          w-24 sm:w-28
          drop-shadow-xl
        "
      />
    </div>
  </div>

  {/* INDICATORS */}
  <div className="flex justify-center gap-2 mt-2">
    <span className="w-2 h-1 rounded-full bg-[#E2CC9B]" />
    <span className="w-4 h-1 rounded-full bg-[#F4B321]" />
    <span className="w-2 h-1 rounded-full bg-[#E2CC9B]" />
  </div>
</div>


    
 </> );
};

export default HeroBanner;
