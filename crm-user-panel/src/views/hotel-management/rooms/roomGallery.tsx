import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import GalleryLightbox from "./GalleryLightbox";
import { AmenitiesModal } from "./roomsModal";
import { galleryGridData } from "./roomGalleryData";

const lightboxImages = galleryGridData.map((item) => ({ src: item.image, caption: item.title }));

const RoomGallery = () => {
  const [amenitiesOpen, setAmenitiesOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const stepLightbox = useCallback(
    (delta: number) =>
      setLightboxIndex((current) =>
        current === null
          ? current
          : (current + delta + lightboxImages.length) % lightboxImages.length,
      ),
    [],
  );
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.roomExplorer} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Gallery</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Deluxe King &mdash; Room 204</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setAmenitiesOpen(true)}
            >
              <i className="icon-wifi text-[13px]" />
              Amenities
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-upload text-[13px]" />
              Upload Photo
            </button>
          </div>
        </div>

        {/* ============ Hero ============ */}
        <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80">
          <ImageWithBasePath
            src="assets/img/room-gallery/hero.jpg"
            alt="Deluxe King Room"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.72)_0%,rgba(0,0,0,.15)_55%,rgba(0,0,0,0)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 flex-wrap">
            <div>
              <span className="badge-soft badge-primary !text-[10.5px] mb-2">
                <i className="icon-crown text-[10px]" />
                Signature Suite
              </span>
              <h2 className="font-display font-bold text-[22px] text-white leading-tight">
                Deluxe King &mdash; Room 204
              </h2>
              <p className="text-[12.5px] text-white/80 mt-1 flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-1">
                  <i className="icon-ruler text-[12px]" />
                  42 m&sup2;
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-users text-[12px]" />
                  2 Guests
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-star text-[12px] u-color-color-warning-400" />
                  4.9 (128 reviews)
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="btn !bg-white !text-black !text-[12.5px]">
                <i className="icon-download text-[13px]" />
                Download All
              </button>
            </div>
          </div>
        </div>

        <label className="flex flex-col items-center justify-center gap-2 p-8 rounded-xl cursor-pointer [border:2px_dashed_var(--border-default)] bg-[var(--surface-sunken)]">
          <input type="file" accept="image/jpeg,image/png" multiple className="hidden" />
          <span className="grid place-items-center size-11 rounded-full bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
            <i className="icon-image-up text-[18px]" />
          </span>
          <span className="block text-[12.5px] font-semibold">Drag &amp; drop photos here</span>
          <span className="block text-[11.5px] text-[var(--text-tertiary)]">
            or <span className="text-[var(--color-primary-600)] font-semibold">browse to upload</span> &middot; JPG, PNG up
            to 10MB
          </span>
        </label>

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h3 className="text-[15px] font-display font-bold">Room Photos</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {galleryGridData.map((item, idx) => (
            <div
              key={item.id}
              className="group relative rounded-xl h-40 overflow-hidden cursor-pointer"
              onClick={() => setLightboxIndex(idx)}
            >
              <ImageWithBasePath
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.55)_0%,rgba(0,0,0,0)_45%)]" />
              {item.isFeatured && (
                <span className="absolute top-2 left-2 badge-soft badge-primary !text-[10px] shadow-sm">
                  <i className="icon-star text-[9px]" />
                  ویژه
                </span>
              )}
              <button
                type="button"
                className="absolute top-2 right-2 grid place-items-center size-7 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="باز کردن"
              >
                <i className="icon-maximize-2 text-[12px]" />
              </button>
              <span className="absolute bottom-2 left-2.5 text-[11.5px] font-semibold text-white">{item.title}</span>
            </div>
          ))}
        </div>
      </main>
      <AmenitiesModal
        open={amenitiesOpen}
        onClose={() => setAmenitiesOpen(false)}
      />
      <GalleryLightbox
        images={lightboxImages}
        index={lightboxIndex}
        onClose={closeLightbox}
        onStep={stepLightbox}
      />
    </>
  );
};

export default RoomGallery;
