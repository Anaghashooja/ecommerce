import { categories } from "./Category";
type CategorySidebarProps = {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
};

const CategorySidebar = ({
  selectedCategory,
  onSelectCategory,
}: CategorySidebarProps) => {
  return (
    <aside className="hidden md:block md:w-[90px] lg:w-[108.9px] shrink-0">
      <h2 className="font-poppins font-medium text-[18px] lg:text-[20px] mb-[16px]">
        Category
      </h2>

      <div className="bg-[#E6F3E7] rounded-[16.22px] p-[8px] md:h-[760px] lg:h-[930px] overflow-y-auto no-scrollbar">
        <div className="flex flex-col gap-[11.59px] items-center">
         {categories.map((cat) => {
  const isActive = selectedCategory === cat.id;

  return (
    <div
      key={cat.id}
      onClick={() => onSelectCategory(cat.id!)}
      className={`
        cursor-pointer
        w-[80px] h-[110px]
        lg:w-[95px] lg:h-[123px]
        rounded-[10px] flex flex-col items-center p-[3px]
        ${isActive ? "bg-[#038910]" : "bg-white"}
      `}
    >
      <div className="w-[72px] h-[72px] lg:w-[89px] lg:h-[89px] rounded-[8px] overflow-hidden">
        <img src={cat.image} className="w-full h-full object-cover" />
      </div>

      <p
        className={`text-[12px] lg:text-[14px] mt-1 text-center ${
          isActive ? "text-white" : "text-[#949494]"
        }`}
      >
        {cat.name}
      </p>
    </div>
  );
})}

        </div>
      </div>
    </aside>
  );
};

export default CategorySidebar;