import React from "react";
import delivery from "../IMAGES/delivery.png";
import offer from "../IMAGES/offer.png";
import product from "../IMAGES/product.png";
type Feature = {
  title: string;
  description: string;
  icon: string
};

const features: Feature[] = [
  {
    title: "Fastest Delivery",
    description:
      "Get your order delivered to your doorstep at the earliest from our nearest warehouse.",
    icon: delivery 
  },
  {
    title: "Best Prices & Offers",
    description: "Best price in the market and weekly surprise sales.",
    icon: offer
  },
  {
    title: "Wide Range of Products",
    description:
      "Variety of products from best brands with best quality.",
    icon: product
  },
];

const WhyShop: React.FC = () => {
  return (
    <section className="hidden md:flex w-full justify-center py-6 md:py-16 2xl:py-24">
      <div className="w-full max-w-403.5 px-6 2xl:px-0  2xl:max-w-500 2xl:mx-auto">
        {/* Title */}
        <h2 className="text-center font-poppins font-semibold text-[24px] leading-9 text-[#070707] mb-10 md:text-[22px]
            lg:text-[24px]
             md:mb-10 2xl:text-[28px]
            2xl:leading-10.5
            2xl:mb-14
           
            md:leading-9">
          Why shop from Thalambur Maligai Mandi
        </h2>

        {/* Yellow Container */}
        <div className="bg-[#FEF7E9] rounded-[10px] px-10 py-10 2xl:px-20 2xl:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 2xl:gap-16">
            {features.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 md:gap-5 2xl:gap-6"
              >
                {/* Icon */}
               <div className="w-16 h-16 bg-white rounded-[10px] flex items-center justify-center  md:w-20
                    md:h-20  2xl:w-24 2xl:h-24">
  <img
    src={item.icon}
    alt={item.title}
    className="w-8 h-8 md:w-10 md:h-10 2xl:w-12 2xl:h-12  object-contain"
  />
</div>

                {/* Text */}
                <div>
                  <h3 className="font-poppins font-medium text-[20px]  md:text-[20px] leading-7.5 text-[#070707] mb-2  md:leading-7.5  2xl:text-[22px]
                      2xl:leading-8.5">
                    {item.title}
                  </h3>
                  <p className="font-poppins   md:text-[15px] font-medium text-[14px]  md:leading-5.5 leading-5 text-[#7C7C7C] 2xl:text-[16px] 2xl:leading-6.5">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyShop;
