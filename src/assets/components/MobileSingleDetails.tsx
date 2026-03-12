import { useState } from "react";

type ProductDetailsSectionProps = {
  title?: string;
  description: string;
  collapsedHeight?: number;
};

const ProductDetailsSection = ({
  title = "Product Details",
  description,
  collapsedHeight = 252,
}: ProductDetailsSectionProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-[402px] flex flex-col mt-5 pb-30">
      {/* Header */}
      <div className="h-[30px] px-5 flex items-center">
        <h2 className="text-[20px] leading-[30px] font-medium text-[#333333] font-poppins">
          {title}
        </h2>
      </div>

      {/* Content */}
      <div className="px-5 py-[10px]">
        <div
          className="text-[14px] leading-[21px] text-[#888888] font-roboto capitalize overflow-hidden transition-all duration-300"
          style={{
            maxHeight: expanded ? "none" : `${collapsedHeight}px`,
          }}
        >
          {description}
        </div>

        {!expanded && (
          <button
            onClick={() => setExpanded(true)}
            className="mt-2 text-[14px] font-roboto text-[#038910]"
          >
            Read More
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductDetailsSection;
