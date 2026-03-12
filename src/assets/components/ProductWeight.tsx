import { useState } from "react";

type Option = {
  label: string;
  value: string;
  disabled?: boolean;
};

type Props = {
  options: Option[];
  defaultValue?: string;
  onChange?: (value: string) => void;
};

const ProductWeightSelector = ({
  options,
  defaultValue,
  onChange,
}: Props) => {
  const [selected, setSelected] = useState(defaultValue ?? options[0]?.value);

  const handleSelect = (value: string) => {
    setSelected(value);
    onChange?.(value);
  };

  return (
    <div className="flex items-center justify-between px-5 h-[50px]">
      {/* LABEL */}
      <span className="text-[16px] font-roboto text-[#333]">
        Qty:
      </span>

      {/* OPTIONS */}
      <div className="flex gap-4">
        {options.map((opt) => {
          const isActive = selected === opt.value;

          return (
            <button
              key={opt.value}
              disabled={opt.disabled}
              onClick={() => handleSelect(opt.value)}
              className={`
                w-[68px] h-[40px]
                rounded-lg
                text-[14px] font-roboto
                flex items-center justify-center
                transition
                ${
                  isActive
                    ? "bg-[#038910] text-white"
                    : "border border-[#D1D9E6] text-[#333]"
                }
                ${opt.disabled ? "opacity-80 cursor-not-allowed" : ""}
              `}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProductWeightSelector;
