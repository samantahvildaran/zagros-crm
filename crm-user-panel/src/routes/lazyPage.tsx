import { Suspense, type ComponentType } from "react";
import { useLocation } from "react-router-dom";
import ErrorBoundary from "../components/error-boundary/ErrorBoundary";
import PageSkeleton, { type SkeletonVariant } from "../components/skeleton/pageSkeleton";
import { useModalOverlay } from "../hooks/useModalOverlay";
import { usePageAnimations } from "../hooks/usePageAnimations";
import { usePrelineInit } from "../hooks/usePrelineInit";
import Error500 from "../views/auth-pages/error500";

// Rendered inside the Suspense boundary, so it only runs once the lazy page's DOM is committed (a timer after
// navigation would fire before slow chunks arrive).
const PageInit = () => {
  usePrelineInit();
  useModalOverlay();
  usePageAnimations();
  return null;
};

interface LazyPageProps {
  Page: ComponentType;
  variant: SkeletonVariant;
}

// React Router navigates inside startTransition, which keeps the previous page on
// screen while the next chunk loads. Keying on the pathname mounts each route fresh so
// the skeleton actually shows; resetting on the location key clears a crash on any
// navigation. Error500 is bundled eagerly so it still renders when a chunk fails to load.
const LazyPage = ({ Page, variant }: LazyPageProps) => {
  const { pathname, key } = useLocation();
  return (
    <ErrorBoundary key={pathname} resetKey={key} fallback={<Error500 />}>
      <Suspense fallback={<PageSkeleton variant={variant} />}>
        <Page />
        <PageInit />
      </Suspense>
    </ErrorBoundary>
  );
};

export default LazyPage;
