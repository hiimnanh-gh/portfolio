import { useEffect, useRef } from "react";
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigate,
  useNavigation,
  useNavigationType,
} from "react-router";
import Navbar from "@/features/navigation/Navbar";
import SiteFooter from "./SiteFooter";
import { useLanguage } from "@/shared/contexts/languageContext";
import {
  applyDocumentMetadata,
  resolveRouteMetadata,
} from "@/app/routes/routeMetadata";
import { LEGACY_HASH_ROUTES } from "@/app/routes/routePaths";
import PageCurtain from "@/shared/motion/PageCurtain";
import { usePageMotion } from "@/shared/motion/usePageMotion";
import "./layout.css";
import "@/shared/motion/page-motion.css";

export default function MainLayout() {
  const { lang, locale } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const navigation = useNavigation();
  const historyAction = useNavigationType();
  const shellRef = useRef(null);
  const curtainRef = useRef(null);
  usePageMotion(shellRef, curtainRef, location.pathname, historyAction);
  const mainRef = useRef(null);
  const previousPathnameRef = useRef(location.pathname);

  // Migrate known legacy single-page hash links (#works, #teaching, #contact, etc.)
  // using replace navigation without touching accessibility anchors like #main-content.
  useEffect(() => {
    const rawHash = location.hash;
    if (!rawHash) return;
    const normalizedHash = rawHash.toLowerCase();
    const mappedRoute = LEGACY_HASH_ROUTES[normalizedHash];
    if (!mappedRoute) return;
    if (location.pathname === mappedRoute && !location.hash) return;
    navigate(mappedRoute, { replace: true });
  }, [location.hash, location.pathname, navigate]);

  // Synchronize localized document title, description, canonical link and <html lang>.
  useEffect(() => {
    const metadata = resolveRouteMetadata({
      pathname: location.pathname,
      lang,
    });
    applyDocumentMetadata({ ...metadata, lang });
  }, [location.pathname, lang]);

  // Move keyboard/screen-reader focus to the primary landmark on real route transitions
  // without scrolling or stealing focus during language/theme/query-only updates.
  useEffect(() => {
    if (previousPathnameRef.current === location.pathname) return;
    previousPathnameRef.current = location.pathname;

    const frame = requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname]);

  const isRouteLoading = navigation.state === "loading";

  return (
    <div className="layout-shell" ref={shellRef} data-history={historyAction}>
      <a href="#main-content" className="skip-link">
        {locale.navigation.skipToContent}
      </a>

      <Navbar />
      <PageCurtain curtainRef={curtainRef} pathname={location.pathname} />

      {isRouteLoading && (
        <div
          role="status"
          aria-live="polite"
          aria-label={locale.common.loadingPage}
          className="route-loading-bar"
        />
      )}

      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className="studio-main layout-main scroll-mt-[var(--header-height)] [overflow-wrap:anywhere] focus:outline-none"
      >
        <Outlet />
      </main>

      <SiteFooter />

      {/* Key scroll restoration by pathname so ?category= filter updates never reset scroll. */}
      <ScrollRestoration getKey={(loc) => loc.pathname} />
    </div>
  );
}
