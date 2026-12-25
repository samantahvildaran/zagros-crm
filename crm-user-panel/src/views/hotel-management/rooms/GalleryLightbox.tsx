import { useEffect } from "react";
import { createPortal } from "react-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";

export type LightboxImage = { src: string; caption: string };

interface GalleryLightboxProps {
  images: LightboxImage[];
  // Index of the photo on screen; null keeps the lightbox closed.
  index: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}

// Full-screen photo viewer: Escape closes, the arrow keys and the side buttons step through.
const GalleryLightbox = ({ images, index, onClose, onStep }: GalleryLightboxProps) => {
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onStep(-1);
      if (event.key === "ArrowRight") onStep(1);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("overflow-hidden");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("overflow-hidden");
    };
  }, [open, onClose, onStep]);

  if (index === null) return null;
  const item = images[index];

  return createPortal(
    <div className="fixed inset-0 z-[999]">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <div
        className="absolute inset-0 flex items-center justify-center p-4 sm:p-10"
        onClick={(event) => event.target === event.currentTarget && onClose()}
      >
        <button
          type="button"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 grid place-items-center size-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
        <button
          type="button"
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 grid place-items-center size-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          onClick={() => onStep(-1)}
          aria-label="قبلی"
        >
          <i className="icon-chevron-left text-[18px]" />
        </button>
        <button
          type="button"
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 grid place-items-center size-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          onClick={() => onStep(1)}
          aria-label="بعدی"
        >
          <i className="icon-chevron-right text-[18px]" />
        </button>
        <div className="max-w-4xl w-full">
          <ImageWithBasePath
            src={item.src}
            alt={item.caption}
            className="w-full max-h-[75vh] object-contain rounded-xl"
          />
          <div className="flex items-center justify-between mt-3 text-white/90">
            <p className="text-[13.5px] font-semibold">{item.caption}</p>
            <p className="text-[12px] text-white/60">
              {index + 1} / {images.length}
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default GalleryLightbox;
