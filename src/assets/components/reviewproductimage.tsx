import { useState } from "react";

type ImageItem = {
  id: number;
  src: string;
};

type ProductImageGalleryProps = {
  images: string[]; // main images
};

const ProductImageGallery = ({ images }: ProductImageGalleryProps) => {
  if (!images || images.length === 0) return null;

  // Repeat first image 4 times for thumbnails
  const galleryImages: ImageItem[] = Array.from({ length: 4 }, (_, index) => ({
    id: index + 1,
    src: images[0], // repeat the first image
  }));

  const [activeImage, setActiveImage] = useState<ImageItem>(galleryImages[0]);

  return (
    <div className="w-full lg:w-[615px]">
      {/* Main Image */}
      <div className="flex items-center justify-center h-[400px] sm:h-[500px] lg:h-[615px] rounded-[16px] border border-[#F2F2F2] bg-white shadow-sm">
        <img
          src={activeImage.src}
          alt="Product"
          className="h-[300px] sm:h-[400px] lg:h-[500px] object-contain"
        />
      </div>

      {/* Thumbnails */}
      <div className="mt-4 flex justify-center gap-2 sm:gap-3 mb-6">
        {galleryImages.map((img) => {
          const isActive = img.id === activeImage.id;

          return (
            <button
              key={img.id}
              onClick={() => setActiveImage(img)}
              className={`
                flex items-center justify-center
                h-[70px] w-[70px] sm:h-[75px] sm:w-[75px] lg:h-[85px] lg:w-[85px]
                rounded-[12px] border
                ${isActive ? "border-[#038910] shadow-md" : "border-[#E5E5E5]"}
                bg-white
                hover:border-[#038910] transition
              `}
            >
              <img
                src={img.src}
                alt={`Thumbnail ${img.id}`}
                className="h-[50px] sm:h-[55px] lg:h-[69px] object-contain"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProductImageGallery;
