import type React from "react"

type PromocardProps={
    bgColor?:string,
    title?:string,
    subtitle?:string,
    badgeText?:string,
    image?:string
};
const PromoCard:React.FC<PromocardProps>=({
    bgColor,title,subtitle,badgeText,image, 
})=>{
  return (
    <div
      className={`hidden md:flex relative justify-between items-center rounded-xl p-6 md:p-7
        lg:p-6
        xl:p-7
        2xl:p-8
        3xl:p-14 text-white ${bgColor}`}
    >
      {/* LEFT CONTENT */}
      <div className=" max-w-105
          md:max-w-115
          lg:max-w-130
          xl:max-w-145
          2xl:max-w-162.5
          3xl:max-w-[720px]
          space-y-4
          xl:space-y-5
          2xl:space-y-5">
        <h3 className=" text-xl
            md:text-2xl
            lg:text-xl
            xl:text-xl
            2xl:text-2xl
            3xl:text-6xl
            font-bold leading-snug font-poppins">
          {title}
        </h3>

        <p className="  text-sm
            md:text-base
            lg:text-lg
            xl:text-xl
            2xl:text-sm
            font-medium font-poppins opacity-90">
          {subtitle}
        </p>

        <div className=" inline-flex justify-start rounded-xl bg-[#3B261A]
            w-100 px-4 py-3
            md:w-70
            lg:w-75
            xl:w-80
            2xl:w-100
            3xl:w-[680px]">
          <span className="  font-normal font-port  md:text-xl
              lg:text-sm  
              xl:text-sm
              2xl:text-lg">
            {badgeText}
          </span>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      {image && (
        <div className="hidden md:block relative ">
          <div className="bg-white rounded-lg overflow-hidden -ml-6 mb-15 w-72.5 h-47.5
              md:w-15 md:h-20
              lg:w-37.5 lg:h-25 lg:mb-20
              xl:w-50 xl:h-40
              2xl:w-72.5 2xl:h-47.5">
            <img
              src={image}
              alt="promo"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Glow */}
           
        </div>
      )}
    </div>
  );
};

const PromoCards: React.FC = () => {
  return (
    <section className=" w-full flex justify-center -mt-25
        py-16
        lg:py-20
        xl:py-24
        2xl:py-28
        3xl:py-32">
      <div className=" w-full grid gap-8 px-4
          max-w-550
          md:grid-cols-2
          xl:gap-10
          2xl:gap-12
          3xl:gap-16">
        {/* CARD 1 */}
        <PromoCard
          bgColor="bg-[#E8BB73]"
          title="Order before 2PM for same day delivery"
          subtitle="Accept all type of payments"
          badgeText="Best price, Best Deals, Save a lot"
          image="src/assets/IMAGES/oil.jpg"
        />

        {/* CARD 2 */}
        <PromoCard
          bgColor="bg-[#5BAECE]"
          title="Order before 2PM for same day delivery"
          subtitle="Accept all type of payments"
          badgeText="Best price, Best Deals, Save a lot"
          image="src/assets/IMAGES/rice.png"
        />
      </div>
    </section>
  );
};

export default PromoCards;