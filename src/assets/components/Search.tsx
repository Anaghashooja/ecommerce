import { useState } from "react";
import { type Product } from "./Product";
import EdibleOilSection from "./Edibleoilsection";

type RecentSearch = {
  name: string;
  image: string;
};

type Category = {
  id: string;
  name: string;
  count: number | string;
};

type SearchOverlayProps = {
  open: boolean;
  onClose: () => void;
  onClearRecent: () => void;
  recentSearches: RecentSearch[];
  products: Product[];
  selectedCategory: string;
  searchTerm: string;
  categories: Category[];
  setSearchTerm: (value: string) => void;
  showFilters: boolean;
};

const SearchOverlay = ({
  open,
  onClose,
  onClearRecent,
  recentSearches,
  products,
  selectedCategory,
  searchTerm,
  categories,
  showFilters,
  setSearchTerm,
}: SearchOverlayProps) => {
  /** 🟡 Draft (UI-only) */
  const [draftCategory, setDraftCategory] =
    useState<string>(selectedCategory);

  const [draftPriceRange, setDraftPriceRange] =
    useState<[number, number]>([1, 100]);

  /** 🟢 Applied (used for filtering products) */
  const [appliedCategory, setAppliedCategory] =
    useState<string>(selectedCategory);


  const [appliedPriceRange, setAppliedPriceRange] =
    useState<[number, number]>([1, 100]);
    const handleClearFilters = () => {
  setDraftCategory("all");
  setDraftPriceRange([1, 100]);
  setAppliedCategory("all");
  setAppliedPriceRange([1, 100]);
};




  if (!open) return null;

  return (
    <div
      className=" fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[20px] "
      onClick={onClose}
    >
      <div
        className='
          relative w-full md:h-auto
          md:mt-16 md:rounded-[20px]
          bg-white overflow-y-auto  ${showFilters ? "overflow-hidden" : "overflow-y-auto"}
          p-4 md:p-6 lg:p-8
          md:max-w-[700px] md:max-h-[100vh]
          lg:max-w-[1000px] lg:max-h-[100vh]
          xl:max-w-[1400px] xl:max-h-[100vh]
          2xl:max-w-[1600px] 2xl:max-h-[80vh]

          3xl:max-w-[1920px] @max-3xl:max-h-[100vh]
        '
        onClick={(e) => e.stopPropagation()}
      >
        {/* SEARCH INPUT */}
        <div className="flex items-center h-[48px] bg-[#E0F4E2] rounded-lg px-4 gap-3 mb-6">
          <span className="text-green-700">🔍</span>
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products"
            className="flex-1 bg-transparent outline-none text-sm md:text-base"
          />
        </div>

        {/* RECENT SEARCHES */}
       {!showFilters && recentSearches.length > 0 && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm md:text-base text-gray-500">
                Recent Searches
              </p>
              <button
                onClick={onClearRecent}
                className="text-sm md:text-base text-green-600 hover:underline"
              >
                Clear
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {recentSearches.map((item) => (
                <div
                  key={item.name}
                  onClick={() => setSearchTerm(item.name)}
                  className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-8 h-8 md:w-10 md:h-10 object-contain"
                  />
                  <span className="text-sm md:text-base font-medium">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FILTER CARD */}
        {showFilters && (
  <div
  className="
    bg-[#F4F4F4] rounded-[12px]
    w-full max-w-[1080px]
    mx-auto

    /* height control (unchanged) */
    max-h-[calc(100vh-160px)]
    md:max-h-[calc(120vh-220px)]
    xl:max-h-[calc(120vh-220px)]
    2xl:max-h-[calc(100vh-300px)]

    h-full

    /* IMPORTANT: disable scrolling */
    overflow-hidden

    /* layout */
    grid grid-rows-[auto_1fr_auto]
    p-4 sm:p-5 md:p-6 lg:p-7 xl:p-8
  "
>




         {/* FILTER HEADER */}
<div className="flex items-center justify-between mb-4">
  {/* Clear */}
  <button
    onClick={handleClearFilters}
    className="text-sm text-orange-600 font-medium hover:underline"
  >
    Clear Filter
  </button>

  {/* Title */}
  <h3 className="text-base md:text-lg font-semibold">
    Filter
  </h3>

  {/* Close */}
  <button
    onClick={() => {
      setDraftCategory(appliedCategory);
      setDraftPriceRange(appliedPriceRange);
      onClose();
    }}
    className="text-gray-500 hover:text-gray-800 text-xl leading-none"
    aria-label="Close filter"
  >
    ✕
  </button>
</div>


          {/* CATEGORIES */}
          <p className="text-sm font-medium mb-3">Categories</p>

         <div className="flex flex-wrap gap-2 md:gap-3 xl:gap-4 mb-6">

            {categories.map((cat) => {
              const active = draftCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setDraftCategory(cat.id)}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg border
                    text-sm font-medium
                    ${
                      active
                        ? "bg-green-600 text-white border-green-600"
                        : "text-gray-700 border-gray-300"
                    }
                  `}
                >
                  {cat.name}
                  <span className={active ? "text-white" : "text-green-600"}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* PRICE RANGE */}
          <p className="text-sm font-medium mb-3">Price</p>

         <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-3">

            <input
              type="number"
              value={draftPriceRange[0]}
              onChange={(e) =>
                setDraftPriceRange([
                  +e.target.value,
                  draftPriceRange[1],
                ])
              }
              className="w-24 px-3 py-2 rounded-lg border text-sm"
            />
            <span className="text-sm">to</span>
            <input
              type="number"
              value={draftPriceRange[1]}
              onChange={(e) =>
                setDraftPriceRange([
                  draftPriceRange[0],
                  +e.target.value,
                ])
              }
              className="w-24 px-3 py-2 rounded-lg border text-sm"
            />
          </div>

          <input
            type="range"
            min={1}
            max={100}
            value={draftPriceRange[1]}
            onChange={(e) =>
              setDraftPriceRange([
                draftPriceRange[0],
                +e.target.value,
              ])
            }
            className="w-full accent-green-600"
          />

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 pt-4">


            <button
              onClick={() => {
                setDraftCategory(appliedCategory);
                setDraftPriceRange(appliedPriceRange);
                onClose();
              }}
              className="px-6 py-2 rounded-lg bg-gray-200 text-sm font-medium"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                setAppliedCategory(draftCategory);
                setAppliedPriceRange(draftPriceRange);
                onClose();
              }}
              className="px-6 py-2 rounded-lg bg-green-600 text-white text-sm font-medium"
            >
              Apply Filter
            </button>
          </div>
        </div>)}

        {/* PRODUCTS */}
       {/* PRODUCTS — hide when filters are open */}
{!showFilters && (
  <EdibleOilSection
    products={products}
    selectedCategory={appliedCategory}
    searchTerm={searchTerm}
    priceRange={appliedPriceRange}
  />
)}

      </div>
    </div>
  
  );
};

export default SearchOverlay;
