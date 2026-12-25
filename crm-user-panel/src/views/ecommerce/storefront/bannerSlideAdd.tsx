import { useState } from "react";
import {
  CompactDraftSavedModal,
  CompactSuccessModal,
  CompactValidationModal,
} from "../../../components/modal/CompactDialogs";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const BannerSlideAdd = () => {
  const [heading, setHeading] = useState("");
  const [link, setLink] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [createdOpen, setCreatedOpen] = useState(false);
  const [invalidOpen, setInvalidOpen] = useState(false);

  const publish = () => {
    if (!(heading.trim() && link.trim())) {
      setInvalidOpen(true);
      return;
    }
    setCreatedOpen(true);
  };

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        {/* ============ Header ============ */}
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.bannersHeroSliders}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Slide</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              Create a new homepage or campaign hero slide
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          {/* ============ Main Form ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">
                Slide Content
              </h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Slide Image
                </label>
                <div className="flex items-center justify-center p-8 rounded-lg border-2 border-dashed text-center mt-1.5 u-border-color-border-default">
                  <div>
                    <i className="icon-image text-[24px] text-tertiary" />
                    <p className="text-[11.5px] mt-1.5 text-tertiary">
                      Drag an image here or click to browse · 1920×600
                      recommended
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  {"Heading "}
                  <span className="text-danger-500">*</span>
                </label>{" "}
                <input
                  type="text"
                  value={heading}
                  onChange={(event) => setHeading(event.target.value)}
                  placeholder="e.g. Summer Sale — Up to 40% Off"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Subheading
                </label>{" "}
                <input
                  type="text"
                  placeholder="Optional supporting text"
                  className="w-full field-control"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Button Label
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="Shop Now"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Button Link
                  </label>{" "}
                  <input
                    type="text"
                    value={link}
                    onChange={(event) => setLink(event.target.value)}
                    placeholder="/collections/summer-sale"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Starts
                  </label>
                  <DatePicker />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Ends
                  </label>
                  <DatePicker />
                </div>
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">وضعیت</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="slideStatus"
                  className="size-4 accent-primary"
                  defaultChecked
                />{" "}
                <span>فعال</span>
              </label>{" "}
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="slideStatus"
                  className="size-4 accent-primary"
                />{" "}
                <span>زمان‌بندی‌شده</span>
              </label>{" "}
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="slideStatus"
                  className="size-4 accent-primary"
                />{" "}
                <span>پیش‌نویس</span>
              </label>
            </div>
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">Placement</h2>
              <Select
                options={[
                  { value: "Homepage Hero", label: "Homepage Hero" },
                  {
                    value: "Category Page Banner",
                    label: "Category Page Banner",
                  },
                  {
                    value: "Campaign Landing Page",
                    label: "Campaign Landing Page",
                  },
                ]}
                defaultValue={"Homepage Hero"}
              />
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 text-primary-600" />
              <p className="text-[11.5px] text-secondary">
                Tip: Keep headings under 8 words — short, punchy copy converts
                best on hero slides.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link
            to={all_routes.bannersHeroSliders}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>{" "}
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={publish}
            >
              <i className="icon-check text-[13px]" />
              Add Slide
            </button>
          </div>
        </div>
      </div>
      <CompactDraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        title="پیش‌نویس ذخیره شد"
        message="Your slide draft has been saved."
      />
      <CompactSuccessModal
        open={createdOpen}
        onClose={() => setCreatedOpen(false)}
        title="Slide Added"
        message="The new slide has been added to the rotation."
        linkLabel="Back to Slides"
        linkTo={all_routes.bannersHeroSliders}
      />
      <CompactValidationModal
        open={invalidOpen}
        onClose={() => setInvalidOpen(false)}
        title="فیلدهای الزامی تکمیل نشده‌اند"
        message="Please enter a heading and button link before adding this slide."
      />
    </>
  );
};

export default BannerSlideAdd;
