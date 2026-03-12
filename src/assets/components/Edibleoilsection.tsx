import ProductCard from "./Varientproduct";
import canoil from "../IMAGES/canoil.png";
 import bigbtl from "../IMAGES/bigbottle.png";
 import bottleoil from "../IMAGES/bottleoil.png";
import packetoil from "../IMAGES/packetoil.png";
import smlbtl from "../IMAGES/smlbtl.png";
import type { Product } from "./Product";
 

const edibleOilProducts = [
  {
    id: 1,
    categoryId: "edible-oils",
    name: "Cooking Oil",
    unit: "1 L",
    price: 100,
    mrp: 100,
     
    image: canoil,
  },
  {
    id: 2,
    categoryId: "edible-oils",
    name:  "Cooking Oil",
    unit: "2 L",
    price: 10,
    hasQty: true,
   
    image: bigbtl,
  },
  {
    id: 3,
    name:  "Cooking Oil",
    unit: "1 L",
    price: 100,
    categoryId: "edible-oils",
    mrp:100,
    image: bottleoil,
  },
  {
    id: 4,
    name:  "Cooking Oil",
    unit: "2 L",
    price: 10,
    categoryId: "edible-oils",
    hasQty: true,
    image: packetoil,
  },
  {
    id: 5,
    name:  "Cooking Oil",
    unit: "2 L",
    price: 10,
    categoryId: "edible-oils",
    mrp:100,
    image: smlbtl,
  },
   {
    id: 6,
    name: "Cooking Oil",
    unit: "1 L",
    hasQty: true,
    price: 100,
     categoryId: "edible-oils",
    
    image: canoil,
  },
];

 type Props = {
  selectedCategory: string;
   searchTerm: string;
   
   priceRange?: [number, number];
    products: Product[];
  
};

const categoryTitles: Record<string, string> = {
  "food-grains": "Food Grains",
  "edible-oils": "Edible Oils",
  spices: "Spices",
};

const EdibleOilSection = ({ selectedCategory, searchTerm }: Props) => {
   const normalizedSearch = (searchTerm || "").toLowerCase();

  const filteredProducts = edibleOilProducts.filter(
    (product) =>
      product.categoryId === selectedCategory &&
      product.name.toLowerCase().includes(normalizedSearch)
  );
  return (
    <section className="w-full">
      {/* Category title */}
      <h2 className="text-[18px] font-poppins font-medium mb-4">
        {categoryTitles[selectedCategory]}
      </h2>

      {filteredProducts.length === 0 ? (
        <p className="text-gray-500">No products found</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-[16px]">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              isFirst={index === 0}
            />
          ))}
           {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              isFirst={index === 0}
            />
          ))}
          
        </div>
      )}
    </section>
  );
};

export default EdibleOilSection
