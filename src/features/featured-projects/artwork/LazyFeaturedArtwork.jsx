import { Suspense, lazy } from "react";

const LazyArtworkComponent = lazy(() => import("./FeaturedArtwork"));

/**
 * Splits the below-the-fold SVG artwork illustrations into a dedicated async chunk
 * so the main entry bundle stays lean and below Vite's 500 kB budget while reserving
 * exact 16:10 geometry via its parent container (zero CLS).
 */
export default function LazyFeaturedArtwork(props) {
  return (
    <Suspense fallback={<div className="fp-artwork-fallback" aria-hidden="true" />}>
      <LazyArtworkComponent {...props} />
    </Suspense>
  );
}
