type VariantPopupProps = {
  open: boolean;
  onClose: () => void;
  product: any;
};

const ProductVariantPopup = ({
  open,
  onClose,
  product,
}: VariantPopupProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-[568px] h-[389px] bg-white rounded-[20px] z-10"
      >
        {/* Close button (Figma style) */}
        <button
          onClick={onClose}
          className="absolute -top-20 right-1/2 translate-x-1/2
                     w-[34px] h-[33px] rounded-full bg-white
                     flex items-center justify-center shadow"
        >
          <div className="relative w-[18px] h-[18px] rotate-45">
            <span className="absolute left-1/2 top-0 h-full w-[1.5px] bg-[#038910]" />
            <span className="absolute top-1/2 left-0 w-full h-[1.5px] bg-[#038910]" />
          </div>
        </button>

        {/* Title */}
        <h2 className="mt-10 text-center font-poppins font-semibold text-[20px] text-[#181725]">
          {product.name}
        </h2>

        {/* Variant list */}
        <div className="mt-8 flex flex-col gap-6 items-center">
          {[{ unit: "1L" }, { unit: "2L" }].map((v, i) => (
            <div
              key={i}
              className="w-[497px] h-[115px] border-2 border-[#F3F3F3]
                         rounded-[10px] flex items-center justify-between px-6"
            >
              {/* Left */}
              <div className="flex items-center gap-6">
                {/* Image box */}
                <div className="w-[87px] h-[87px] bg-[#EFEFEF]
                                rounded-[10px] flex items-center justify-center">
                  <img
                    src={product.image}
                    alt=""
                    className="w-[54px] h-[67px] object-contain"
                  />
                </div>

                {/* Unit */}
                <span className="font-roboto text-[14px] text-[#7C7C7C]">
                  {v.unit}
                </span>
              </div>

              {/* Price */}
             {/* Price */}
<div className="flex items-center gap-3 relative">
  {/* Price */}
  <p className="font-lato font-bold text-[20px] text-[#181725]">
    ₹{product.price}
  </p>

  {/* MRP with diagonal strike */}
  <div className="relative">
    <p className="font-lato text-[14px] text-[#B9B9B9]">
      ₹{product.mrp}
    </p>

    {/* Diagonal strike line */}
    <span
      className="absolute left-[-2px] top-[10px]
                 w-[48px] h-[1px]
                 bg-[#070707]
                 -rotate-[160deg]"
    />
  </div>
</div>


              {/* Add button */}
              <button
                className="w-[81px] h-[39.6px] bg-[#E6F3E7]
                           border border-[#038910]
                           rounded-[9.9px]
                           text-[#038910]
                           font-poppins text-[13.8px] font-medium"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductVariantPopup;
