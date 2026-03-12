type BottomActionBarProps = {
  onAddToCart?: () => void;
  onBuyNow?: () => void;
};

const BottomActionBar = ({
  onAddToCart,
  onBuyNow,
}: BottomActionBarProps) => {
  return (
    <div className="fixed bottom-0 left-0 w-full flex justify-center">
      {/* Container */}
      <div className="w-full h-[99px] bg-white border-t border-[#F3F3F3] shadow-[0_-5px_10px_rgba(53,68,119,0.09)] flex flex-col items-center justify-end gap-2">
        
        {/* Buttons */}
        <div className="flex gap-4 pb-3">
          <button
            onClick={onAddToCart}
            className="w-[180px] h-[50px] bg-[#F3F3F3] rounded-lg flex items-center justify-center"
          >
            <span className="text-[14px] font-poppins font-medium text-[#333333]">
              Add To Cart
            </span>
          </button>

          <button
            onClick={onBuyNow}
            className="w-[180px] h-[50px] bg-[#038910] rounded-lg flex items-center justify-center"
          >
            <span className="text-[14px] font-poppins font-medium text-white">
              Buy Now
            </span>
          </button>
        </div>

        {/* Handle Bar */}
        <div className="w-[136px] h-[4.68px] bg-[#DFDFDF] rounded-full mb-2" />
      </div>
    </div>
  );
};

export default BottomActionBar;
