import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { DOCTOR_REVIEWS } from "./doctorReviewsData";

const DoctorReviews = () => {
  return (
    <>
      <Breadcrumb title="دیدگاه‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.doctorProfile} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Patient Reviews</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Dr. Amara Chen · 4.9 average · 212 reviews
            </p>
          </div>
        </div>
        <div className="space-y-3">
          {DOCTOR_REVIEWS.map((review) => (
            <div key={review.id} className="surface-card p-4">
              <div className="flex items-center gap-1 mb-1.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <i
                    key={index}
                    className={`icon-star text-[12px] ${
                      index < review.rating ? "u-color-color-warning-500" : "u-color-border-default"
                    }`}
                  />
                ))}
              </div>
              <p className="text-[12.5px]">"{review.quote}"</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">
                {review.author} · {review.date}
              </p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default DoctorReviews;
