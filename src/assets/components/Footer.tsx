import React from "react";

type FooterLinkGroup = {
  title: string;
  links: string[];
};

type FooterProps = {
  logo: string;
  
  categories: FooterLinkGroup[];
};

const Footer: React.FC<FooterProps> = ({
  logo,
  
  categories,
}) => {
  return (
    <footer className="w-full bg-[#E6F3E7] font-poppins">
      {/* MAIN FOOTER */}
      <div className="max-w-480 mx-auto px-6 xl:px-16 py-14 2xl:max-w-625 2xl:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 2xl:gap-16">

          {/* BRAND */}
          <div className="space-y-0">
         <div className="flex flex-col gap-4">

  {/* LOGO + NAME */}
  <div className="flex items-start gap-0">
  <img
    src={logo}
    alt="Company Logo"
    className="h-15.75 w-12.5 2xl:h-18 2xl:w-22.5 object-contain"
  />

  <div className="leading-4.5 pt-6 md:pt-3.75 2xl:pt-7 2xl:mr-20 2xl:leading-5">
    <p className="text-[14px] font-bold text-[#070707] md:text-[13px] 2xl:text-[16px] ">
      THALAMBUR
    </p>
    <p className="text-[14px] font-bold text-[#070707] md:text-[13px] 2xl:text-[16px]">
      MALIGAI MANDI
    </p>
  </div>
</div>
            </div>

            {/* SOCIAL ICONS */}
         <div className=" flex gap-2.5">
          <div className="w-51.75 h-11.25 flex items-center justify-center gap-5 2xl:gap-8 2xl:w-75 2xl:h-13.75">
              
                   <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 50 50"
    className="w-5 h-5   group-hover:fill-white transition 2xl:w-6 2xl:h-6"
  >
    <path d="M25,3C12.85,3,3,12.85,3,25c0,11.03,8.125,20.137,18.712,21.728V30.831h-5.443v-5.783h5.443v-3.848
      c0-6.371,3.104-9.168,8.399-9.168c2.536,0,3.877,0.188,4.512,0.274v5.048h-3.612c-2.248,0-3.033,2.131-3.033,4.533v3.161h6.588
      l-0.894,5.783h-5.694v15.944C38.716,45.318,47,36.137,47,25C47,12.85,37.15,3,25,3z" />
  </svg>
    <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 30 30"
    className="w-5 h-5 fill-[#070707] group-hover:fill-white transition 2xl:w-6 2xl:h-6"
  >
    <path d="M28,6.937c-0.957,0.425-1.985,0.711-3.064,0.84
      c1.102-0.66,1.947-1.705,2.345-2.951
      c-1.03,0.611-2.172,1.055-3.388,1.295
      c-0.973-1.037-2.359-1.685-3.893-1.685
      c-2.946,0-5.334,2.389-5.334,5.334
      c0,0.418,0.048,0.826,0.138,1.215
      c-4.433-0.222-8.363-2.346-10.995-5.574
      C3.351,6.199,3.088,7.115,3.088,8.094
      c0,1.85,0.941,3.483,2.372,4.439
      c-0.874-0.028-1.697-0.268-2.416-0.667
      c0,0.023,0,0.044,0,0.067
      c0,2.585,1.838,4.741,4.279,5.23
      c-0.447,0.122-0.919,0.187-1.406,0.187
      c-0.343,0-0.678-0.034-1.003-0.095
      c0.679,2.119,2.649,3.662,4.983,3.705
      c-1.825,1.431-4.125,2.284-6.625,2.284
      c-0.43,0-0.855-0.025-1.273-0.075
      c2.361,1.513,5.164,2.396,8.177,2.396
      c9.812,0,15.176-8.128,15.176-15.177
      c0-0.231-0.005-0.461-0.015-0.69
      C26.38,8.945,27.285,8.006,28,6.937z"
    />
  </svg>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 30 30"
    className="w-5 h-5 2xl:w-6 2xl:h-6"
    fill="currentColor"
  >
    <path d="M 9.9980469 3 C 6.1390469 3 3 6.1419531 3 10.001953 L 3 20.001953 C 3 23.860953 6.1419531 27 10.001953 27 L 20.001953 27 C 23.860953 27 27 23.858047 27 19.998047 L 27 9.9980469 C 27 6.1390469 23.858047 3 19.998047 3 Z 
             M 22 7 C 22.552 7 23 7.448 23 8 C 23 8.552 22.552 9 22 9 C 21.448 9 21 8.552 21 8 C 21 7.448 21.448 7 22 7 Z 
             M 15 9 C 18.309 9 21 11.691 21 15 C 21 18.309 18.309 21 15 21 C 11.691 21 9 18.309 9 15 C 9 11.691 11.691 9 15 9 Z 
             M 15 11 A 4 4 0 0 0 11 15 A 4 4 0 0 0 15 19 A 4 4 0 0 0 19 15 A 4 4 0 0 0 15 11 Z"/>
  </svg>
  <svg
  viewBox="0 0 50 50"
  className="w-5 h-5 fill-current 2xl:w-6 2xl:h-6 "
> 
  <path d="M41,4H9C6.24,4,4,6.24,4,9v32c0,2.76,2.24,5,5,5h32c2.76,0,5-2.24,5-5V9C46,6.24,43.76,4,41,4z M17,20v19h-6V20H17z M11,14.47c0-1.4,1.2-2.47,3-2.47s2.93,1.07,3,2.47c0,1.4-1.12,2.53-3,2.53C12.2,17,11,15.87,11,14.47z M39,39h-6v-10c0-2-1-4-3.5-4.04C27,24.96,26,27.02,26,29v10h-6V20h6v2.56c0,0,1.93-2.56,5.81-2.56c3.97,0,7.19,2.73,7.19,8.26V39z" />
</svg>

            </div></div>
          </div>

          {/* CATEGORY COLUMNS */}
          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-8   2xl:gap-14 ">
            {categories.map((group, idx) => (
              <div key={idx}>
                <h4 className="text-xl font-medium text-[#070707] mb-4 xl:text-lg 2xl:text-2xl 2xl:mb-6"> 
                  {group.title} 
                </h4>
                <ul className="space-y-2">
                  {group.links.map((link, i) => (
                    <li
                      key={i}
                      className="text-sm text-[#333333] hover:underline cursor-pointer 2xl:text-base"
                    >
                      {link}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* DOWNLOAD APP */}
          <div>
            <h4 className="text-xl font-medium text-[#070707] mb-4 2xl:text-2xl ">
              Download App
            </h4>

            <div className="space-y-3">
              {/* APP STORE */}
              <div className="flex items-center gap-3 border border-[#B1DAB5] bg-white rounded-lg px-4 py-3">
                <svg width="34" height="40" viewBox="0 0 34 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M28.0788 38.3952C25.9013 40.506 23.5239 40.1727 21.2353 39.1728C18.8134 38.1507 16.5914 38.1063 14.0362 39.1728C10.8366 40.5504 9.14791 40.1505 7.23704 38.3952C-3.60604 27.2188 -2.00624 10.1987 10.3033 9.57657C13.3029 9.7321 15.3916 11.2208 17.1469 11.3541C19.7688 10.8209 22.2796 9.28772 25.0792 9.48769C28.4344 9.75432 30.9674 11.0875 32.6338 13.4872C25.7014 17.6422 27.3456 26.7744 33.7004 29.3296C32.4339 32.6625 30.7896 35.9732 28.0566 38.4174L28.0788 38.3952ZM16.9247 9.44325C16.5914 4.48832 20.6131 0.39995 25.2348 0C25.8791 5.73261 20.0354 9.99874 16.9247 9.44325Z" fill="black"/>
</svg>

                <div>
                  <p className="text-[10px] text-[#333] 2xl:text-[15px]">Download on the</p>
                  <p className="text-[17px] font-medium">App Store</p>
                </div>
              </div>

              {/* PLAY STORE */}
              <div className="flex items-center gap-3 border border-[#B1DAB5] bg-white rounded-lg px-4 py-3">
               <div className="w-10 h-10 flex items-center justify-center">
  <svg
    viewBox="0 0 48 48"
    className="w-10 h-10"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.705 4.043C7.292 4.15 7 4.507 7 5.121v37.97c0 .446.197.745.5.856L27.68 23.883 7.705 4.043z"
      fill="#4DB6AC"
    />
    <path
      d="M33.237 18.36 8.789 4.244c-.388-.224-.77-.283-1.084-.201l19.977 19.84 5.555-5.523z"
      fill="#DCE775"
    />
    <path
      d="M8.417 43.802 33.282 29.445l-5.601-5.562L7.5 43.947c.248.091.566.057.917-.145z"
      fill="#D32F2F"
    />
    <path
      d="M41.398 23.071 33.298 18.395l-5.556 5.523 5.601 5.562 8.059-4.653c.944-.544.853-1.296-.004-1.756z"
      fill="#FBC02D"
    />
  </svg>
</div>

                <div>
                  <p className="text-[10px] text-[#333] 2xl:text-[15px]">Get it on</p>
                  <p className="text-[17px] font-medium">Google Play</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="w-full bg-[#038910] py-3">
        <p className="text-center text-white text-sm">
          © Thalambur Maligai Mandi Private Limited 2025
        </p>
      </div>
    </footer>
  );
};

const FooterPart :React.FC=()=>{
    return(<> <Footer
         logo="src/assets/IMAGES/mandilogo.png"
  
  categories={[
    {
      title: "Category",
      links: ["Food Grains", "Edible Oils", "Snacks", "Milk Products"],
    },
    {
      title: "",
      links: [
        "Beverages",
        "Household Items",
        "Personal Hygiene & Beauty",
        "Health Care",
      ],
    },
    {
      title: "",
      links: ["Instant Food", "Spices & Masala", "All Other Items (AoT)"],
    },
  ]}/>
   </> )}
   export  default FooterPart
