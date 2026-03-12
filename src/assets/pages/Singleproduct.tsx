import { useLocation, useParams } from "react-router-dom";
import FooterPart from "../components/Footer";
import Navbar from "../components/Navbar";
import ProductShelf from "../components/Product";
import { dailyFreshProducts } from "../components/Product";
import RatingSummary from "../components/Review";
import ProductInfoTabs from "../components/Infotab";
import ProductImageGallery from "../components/reviewproductimage";
import ProductDetailsPanel from "../components/Reviewproductdetails";
import MobileProductImage from "../components/SinglemobileProduct";
import MobileProductMeta from "../components/Singlemobilehead";
import ProductWeightSelector from "../components/ProductWeight";
import ProductDetailsSection from "../components/MobileSingleDetails";
import BottomActionBar from "../components/BottomActionBar";

function SingleProduct() {
  const location = useLocation();
  const { id } = useParams();
  const product = location.state?.product || dailyFreshProducts.find((p) => p.id === Number(id));

  if (!product) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  return (
    <div>
      {/* Desktop */}
      <div className="hidden md:block">
        <Navbar />
        <div className="mx-auto max-w-[1440px] px-4">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 xl:gap-34 py-8 lg:py-16">
            <ProductImageGallery images={[product.image]} />
            <ProductDetailsPanel product={product} />
          </div>
        </div>

        <ProductInfoTabs activeTab="review" onChange={() => {}} />
        <RatingSummary
          average={4.9}
          totalReviews={510}
          ratings={[
            { star: 5, count: 480 },
            { star: 4, count: 20 },
            { star: 3, count: 5 },
            { star: 2, count: 3 },
            { star: 1, count: 2 },
          ]}
          review={{
            name: "Dony",
            image: "src/assets/IMAGES/review.jpg",
            text:
              "I’ve been using Sonali Cooking Oil for a few months now. Light, fresh and perfect for daily cooking — never disappoints!",
          }}
        />

        <ProductShelf title="Related Products" products={dailyFreshProducts} />
        <FooterPart />
      </div>

      {/* Mobile */}
      <div className="block md:hidden bg-gray-100  ">
        <MobileProductImage images={[product.image]} />
        <MobileProductMeta
  name={product.name}
  brand="Fruitsleco"
  price={product.price}
  discount={5}
/>
<ProductWeightSelector  
defaultValue="250g"
  options={[
    { label: "150g", value: "150g" },
    { label: "250g", value: "250g" },
    { label: "500g", value: "500g" },
    { label: "50kg", value: "50kg", disabled: true },
  ]}
/>
<ProductDetailsSection description="Apples are not only delicious but also packed with essential nutrients that support overall well-being. They are a rich source of fiber, vitamins, and antioxidants that help maintain a healthy lifestyle. Apples are nutritious and may be good for weight loss by keeping you fuller for longer. They may also promote heart health and support healthy digestion.
As part of a healthful and varied diet, apples can provide natural energy, boost immunity, and refresh your body. Fresh, crunchy, and naturally sweet — apples are the perfect everyday snack for both kids and adults." />
<BottomActionBar/>
      </div>
    </div>
  );
}

export default SingleProduct;
