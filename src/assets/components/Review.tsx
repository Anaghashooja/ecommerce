 import reviwimg from "../images/review.jpg";
 type RatingBar = {
  star: number;
  count: number;
};

type Review = {
  name: string;
  text: string;
  image?: string;
};

type Props = {
  average: number;
  totalReviews: number;
  ratings: RatingBar[];
  review: Review;
};

const ProductReviewSection = ({
  average,
  totalReviews,
  ratings,
  review,
}: Props) => {
  const max = Math.max(...ratings.map((r) => r.count));

  return (
    <section
      className="
        w-full rounded-xl border border-gray-200
        p-4 md:p-6 lg:p-8
        flex flex-col lg:flex-row
        gap-8 lg:gap-10
      "
    >
      {/* LEFT */}
      <div className="flex-1 " >
        <button className="mb-4 rounded-lg border px-4 py-2 text-sm">
          Latest ▼
        </button>

        {/* Review Header */}
        <div className="flex gap-3">
          {review.image ? (
            <img
              src={reviwimg}
              alt={review.name}
              className="h-[29px] w-[29px] rounded-full object-cover"
            />
          ) : (
            <div className="flex h-[29px] w-[29px] items-center justify-center rounded-full bg-gray-300 text-sm font-semibold">
              {review.name[0]}
            </div>
          )}

          <div>
            <p className="text-[16px] md:text-[18px] lg:text-[20px] font-semibold text-[#1A1A1A]">
              {review.name}
            </p>

            <div className="flex gap-1 text-[#FFC107] text-[16px] md:text-[18px]">
              ★★★★★
            </div>

            <p className="mt-1 max-w-full lg:max-w-lg text-sm md:text-[15px] text-gray-600">
              {review.text}
            </p>

            <button className="mt-1 text-sm text-green-600">
              Reply
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="w-full lg:w-[420px] lg:mr-4">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex text-[#FFC107] text-[18px]">
            ★★★★★
          </div>
          <span className="text-[22px] md:text-[24px] font-semibold">
            {average}
          </span>
        </div>

        {ratings.map((r) => (
          <div
            key={r.star}
            className="mb-2 flex items-center gap-3"
          >
            <span className="w-4 text-sm text-gray-500">
              {r.star}
            </span>

            <div className="flex-1 h-3 rounded bg-gray-200">
              <div
                className="h-3 rounded bg-[#FFC107]"
                style={{
                  width: `${(r.count / max) * 100}%`,
                }}
              />
            </div>

            <span className="w-8 text-right text-sm font-medium">
              {r.count}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductReviewSection;
