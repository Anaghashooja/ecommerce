type Category = {
  label: string
  active?: boolean
}

type CategoriesSectionProps = {
  title?: string
  categories?: Category[]
}

export default function Mobilecategory({
  title = "Categories",
  categories = [
    { label: "All", active: true },
    { label: "Fruits" },
    { label: "Vegetables" },
    { label: "Meat" },
  ],
}: CategoriesSectionProps) {
  return (
    <div className="w-full max-w-100.5 mx-auto">

      
      {/* Header */}
      <div className="flex items-center justify-between px-5 h-7.5">
        <h2 className="font-poppins font-medium text-[20px] text-[#333333]">
          {title}
        </h2>
        <button className="font-poppins font-medium text-[15px] text-[#038910]">
          See all
        </button>
      </div>

      {/* Categories Pills */}
      <div className="flex items-center gap-2.75 px-5 h-10">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={`h-10 px-3.75 rounded-lg font-poppins font-medium text-[15px] flex items-center justify-center
              ${
                cat.active
                  ? "bg-[#038910] text-white"
                  : "bg-white text-[#333333] border border-gray-200"
              }
            `}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  )
}
