import { useNavigate } from "react-router-dom";

 

type Product = {
  id: number;
  name: string;
  unit: string;
  price: number;
  mrp?: number;
  image: string;
};

type Props = {
  title: string;
  products?: Product[];
};
 

const AllProductsMobile: React.FC<Props> = ({ title,products }) => {
  const navigate=useNavigate();
  
  return (
    <section className="px-4 mt-4 font-poppins  ">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[18px] font-medium text-[#181725]">
          {title}
        </h2>
        <button className="text-[14px] text-[#038910] font-medium">
          See all
        </button>
      </div>

      {/* Grid */}
      <div className=" flex
    gap-4
    overflow-x-auto
    overflow-y-hidden
    snap-x snap-mandatory
    no-scrollbar">
        {products?.map((item) => (
          <div
            key={item.id}
             onClick={() =>
              navigate(`/product/${item.id}`, {
                state: { product: item },
              })
            }
            className="bg-white rounded-[18px] p-3 shadow-sm  min-w-[48%]
    snap-start"
          >
            {/* Image */}
            <div className="flex justify-center mb-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-22.5 h-22.5 object-contain"
              />
            </div>

            {/* Name */}
            <p className="text-[14px] font-poppins font-medium text-[#181725] leading-tight">
              {item.name}
            </p>

            {/* Unit */}
            <span className="text-[12px] font-roboto text-[#7C7C7C]">
              {item.unit}
            </span>

            {/* Price */}
            <div className="flex items-center justify-between mt-3 font-lato">
              <div>
                <p className="text-[16px] font-lato">
                  ₹{item.price}
                </p>
                {item.mrp && (
                  <p className="text-[12px] line-through text-[#B9B9B9]">
                    ₹{item.mrp}
                  </p>
                )}
              </div>

             <button
  className="
    w-10 h-10
    bg-[#038910]
    rounded-xl
    flex items-center justify-center
  "
>
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 7V6a6 6 0 0112 0v1"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect
      x="4"
      y="7"
      width="16"
      height="13"
      rx="3"
      stroke="white"
      strokeWidth="2"
    />
    <path
      d="M9 12h6"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
</button>

            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
};

export default AllProductsMobile;
