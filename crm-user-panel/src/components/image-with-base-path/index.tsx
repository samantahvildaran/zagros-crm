import { memo, type ComponentPropsWithoutRef } from "react";
import { image_path } from "../../environment";
import { applyProfileImageFallback } from "../../utils/profileAvatar";

// alt is required: pass "" for a purely decorative image.
type ImageProps = Omit<ComponentPropsWithoutRef<"img">, "src" | "alt"> & { src: string; alt: string };

// Absolute/protocol-relative/root-relative URLs are used as they are.
// Root-relative support is important for BASE_URL-backed public assets such as /vector/default-avatar.webp.
const isAbsolute = (src: string) => /^(?:[a-z][a-z\d+.-]*:|\/\/|\/)/i.test(src);

const ImageWithBasePath = ({ src, alt, onError, ...imgProps }: ImageProps) => {
  const resolvedSrc = isAbsolute(src) ? src : `${image_path}${src}`;

  // Keep profile/avatar fallback local to the image as well as the global guard in LayoutSync.
  // This covers header/sidebar avatars immediately, including old sessions whose avatar is missing.
  const handleError: NonNullable<ImageProps["onError"]> = (event) => {
    const handled = applyProfileImageFallback(event.currentTarget);
    if (!handled) onError?.(event);
  };

  // Below-the-fold images load on demand; a caller can pass loading="eager" to opt out.
  return (
    <img
      loading="lazy"
      decoding="async"
      src={resolvedSrc}
      alt={alt}
      onError={handleError}
      {...imgProps}
    />
  );
};

export default memo(ImageWithBasePath);
