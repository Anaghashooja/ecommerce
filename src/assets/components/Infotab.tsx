type Props = {
  activeTab?: "info" | "review";
  onChange?: (tab: "info" | "review") => void;
};

const ProductInfoTabs = ({
  activeTab = "info",
  onChange,
}: Props) => {
  return (
    <div className="w-full">
      {/* Tabs */}
      <div className="flex gap-6 md:gap-10 lg:gap-12 lg:ml-90">
        {/* Additional Information */}
        <button
          onClick={() => onChange?.("info")}
          className={`
            relative font-inter font-semibold
            text-[16px] md:text-[18px] lg:text-[20px]
            leading-[22px] md:leading-[24px]
            ${
              activeTab === "info"
                ? "text-[#070707]"
                : "text-[#070707]/50"
            }
          `}
        >
          Additional Information

          {/* Active underline */}
          {activeTab === "info" && (
            <span
              className="
                absolute left-0
                -bottom-[8px] md:-bottom-[10px] lg:-bottom-[13px]
                h-[2px] w-full bg-[#53B175]
              "
            />
          )}
        </button>

        {/* Review */}
        <button
          onClick={() => onChange?.("review")}
          className={`
            relative font-inter font-semibold
            text-[16px] md:text-[18px] lg:text-[20px]
            leading-[22px] md:leading-[24px]
            ${
              activeTab === "review"
                ? "text-[#070707]"
                : "text-[#070707]/50"
            }
          `}
        >
          Review

          {/* Active underline */}
          {activeTab === "review" && (
            <span
              className="
                absolute left-0
                -bottom-[8px] md:-bottom-[10px] lg:-bottom-[13px]
                h-[2px] w-full bg-[#53B175]
              "
            />
          )}
        </button>
      </div>

      {/* Full-width bottom divider */}
      <div className="mt-3 md:mt-4 h-[1px] w-full bg-[#E6F3E7]" />
    </div>
  );
};

export default ProductInfoTabs;
