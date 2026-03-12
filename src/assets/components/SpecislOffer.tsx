import React from "react";

type Offer = {
  bgColor: string;
   curveColor: string;
  title: string;
  subtitle: string;
  offerText: string;
  buttonText: string;
  image: string;
};

type SpecialOfferBannerProps = {
  offers: Offer[];
};

const SpecialOfferBanner: React.FC<SpecialOfferBannerProps> = ({ offers }) => {
  return (
    <section className="w-full flex justify-center py-12">
      <div
        className="
          w-full max-w-550
          grid grid-cols-1 lg:grid-cols-2
          gap-6 px-4
        "
      >
        {offers.map((offer, index) => (
         <div key={index}
  className={`
    relative flex items-center justify-between
    rounded-lg overflow-hidden
    px-6 py-6
    md:px-8 md:py-6
    lg:px-10 lg:py-8
    xl:px-12
    min-h-30
    md:min-h-37.5
    lg:min-h-43
    ${offer.bgColor}
  `}
>

            {/* ROTATED PRODUCT IMAGE (FIGMA MATCH) */}
<img
  src={offer.image}
  alt={offer.title}
  className="
     absolute
    z-20
    rounded-[23px]
    object-cover
    -rotate-20

    /* ===== MOBILE / TABLET ===== */
    hidden md:block

    /* md – 768px */
    md:right-80 md:top-32.5
    md:w-23.75 md:h-40

    /* lg – 1024px */
    lg:right-55 lg:top-37.5
    lg:w-30 lg:h-50

    /* xl – 1440px (BASE) */
    xl:right-72.5 xl:top-30
    xl:w-35.5 xl:h-58.75

    /* xl2 – 1920px */
    xl2:right-[280px] xl2:top-[60px]
    xl2:w-[165px] xl2:h-[250px]

    /* 2xl – 2560px */
    2xl:right-120 2xl:top-22.5
    2xl:w-47.5 2xl:h-75
    
  "
/>

           {/* TOP-LEFT DECORATIVE CURVE */}
<div className="absolute top-0 left-4 md:left-5 z-10 scale-90 md:scale-100">

  <svg
    width="70"
    height="22"
    viewBox="0 0 70 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M38.9098 19.0497L0 0H69.4464C69.4464 15.6898 53.0014 25.9487 38.9098 19.0497Z"
      fill={offer.curveColor}
    />
  </svg>
</div>
 
            {/* Decorative bottom curve (Figma Vector 3) */}
<div className="absolute bottom-0 right-10 md:right-20 z-0 scale-90 md:scale-100">

  <svg
    width="70"
    height="22"
    viewBox="0 0 70 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M38.9098 2.18726L0 21.2369H69.4464C69.4464 5.54709 53.0014 -4.7118 38.9098 2.18726Z"
      fill={offer.curveColor}
    />
  </svg>
</div>

            {/* LEFT CONTENT */}
           <div className="space-y-3 z-10 max-w-105 text-left md:text-left">
  <h3 className="text-[20px] md:text-[24px] font-bold font-poppins text-[#373123]">
    {offer.title}
  </h3>

  <p className="text-[14px] md:text-[15px] font-medium font-poppins text-[#373123]">
    {offer.subtitle}
  </p>

  <p className="text-[13px] font-medium font-poppins text-white">
    {offer.offerText}
  </p>

  <button className="mt-2 px-4 py-2 bg-[#3B261A] text-white rounded-lg text-[13px]">
    {offer.buttonText}
  </button>
</div>

            {/* RIGHT IMAGE */}
            {/* RIGHT IMAGE */}
{/* RIGHT IMAGE */}
{/* IMAGE + FIGMA GLOW */}
{/* IMAGE + FIGMA GLOW */}
<div className="relative w-45 h-30 flex items-center justify-center md:w-55 md:h-35 lg:w-65 lg:h-40 2xl:w-75 2xl:h-45">
    


 {/* FIGMA ELLIPSE GLOW */}
<svg  className="  absolute
    -right-2.5 -top-5
    w-45 h-45
    md:w-50 md:h-50
    lg:w-55 lg:h-55
    opacity-90
  " viewBox="0 0 187 186" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_f_26_809)">
<ellipse cx="93.0086" cy="33.1292" rx="93.0086" ry="33.1292" transform="matrix(0.708306 -0.705906 0.710459 0.703739 3.75977 135.232)" fill="white"/>
</g>
<defs>
<filter id="filter0_f_26_809" x="-0.000782013" y="-1.90735e-05" width="186.351" height="185.782" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="11.6" result="effect1_foregroundBlur_26_809"/>
</filter>
</defs>
</svg>
<svg className="absolute   top-12.5 w-30 h-30 opacity-70" viewBox="0 0 101 115" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_f_26_810)">
<ellipse cx="40.7197" cy="14.5317" rx="40.7197" ry="14.5317" transform="matrix(0.595278 0.80352 -0.80717 0.590319 37.625 15.7358)" fill="white"/>
</g>
<defs>
<filter id="filter0_f_26_810" x="0.00117111" y="1.14441e-05" width="100.269" height="114.066" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="11.6" result="effect1_foregroundBlur_26_810"/>
</filter>
</defs>
</svg>


 

  {/* Product */}
  <img
    src={offer.image}
    alt={offer.title}
    className="relative z-10 w-30 md:w-37.5 object-contain"
  />
</div>



          </div>
        ))}
      </div>
        
    </section>
  );
  
};
const SpecialOffers:React.FC=()=>{
    return(<SpecialOfferBanner 
        offers={[
        {
          bgColor: "bg-[#E8BB73]",
          title: "Special Offer",
          curveColor: "#C28729",
          subtitle: "Cold Press Sunflower Oil",
          offerText: "20% Offer",
          buttonText: "Buy Now",
          image: "src/assets/IMAGES/oilbg.svg",
        },
        {
          bgColor: "bg-[#EC5759]",
          title: "Special Offer",
          subtitle: "Cold Press Sunflower Oil",
          offerText: "20% Offer",
           curveColor: "#BE0E10", 
          buttonText: "Buy Now",
          image: "src/assets/IMAGES/oilbg.svg",
        },
      ]}
    />
  );
};

export default SpecialOffers;
