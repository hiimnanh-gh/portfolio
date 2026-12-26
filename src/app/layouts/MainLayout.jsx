import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from "react";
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
import {
  LEGACY_HASH_ROUTES,
  LEGACY_HASH_SCROLL_TARGETS,
} from "@/app/routes/routePaths";
import { canSnapshot } from "@/shared/motion/snapshotSupport";
import { usePageMotion } from "@/shared/motion/usePageMotion";
import "./layout.css";
import "@/shared/motion/page-motion.css";
import "@/shared/motion/micro-interactions.css";

const PageCurtain = lazy(() => import("@/shared/motion/PageCurtain"));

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
  const consumedScrollKeyRef = useRef(null);

  // Migrate known legacy single-page hash links (#works, #teaching, #contact, etc.)
  // using replace navigation without touching accessibility anchors like #main-content.
  useEffect(() => {
    const rawHash = location.hash;
    if (!rawHash) return;
    const normalizedHash = rawHash.toLowerCase();
    const mappedRoute = LEGACY_HASH_ROUTES[normalizedHash];
    if (!mappedRoute) return;
    const scrollTarget = LEGACY_HASH_SCROLL_TARGETS[normalizedHash];
    if (location.pathname === mappedRoute && !location.hash) return;
    navigate(mappedRoute, {
      replace: true,
      state: scrollTarget ? { scrollTarget } : undefined,
    });
  }, [location.hash, location.pathname, navigate]);

  // Synchronize localized document title, description, canonical link and <html lang>.
  useEffect(() => {
    const metadata = resolveRouteMetadata({
      pathname: location.pathname,
      lang,
    });
    applyDocumentMetadata({ ...metadata, lang });
  }, [location.pathname, lang]);

  // Runs synchronously after child <Outlet /> and <ScrollRestoration /> commit
  // (before browser paint) so explicit section-targeted CTAs land directly on
  // their target section without double-scrolling or overriding POP restoration.
  useLayoutEffect(() => {
    const scrollTarget =
      typeof location.state?.scrollTarget === "string"
        ? location.state.scrollTarget
        : null;

    if (!scrollTarget || historyAction === "POP") return undefined;
    if (consumedScrollKeyRef.current === location.key) return undefined;

    const targetEl = document.getElementById(scrollTarget);
    if (!targetEl) return undefined;

    consumedScrollKeyRef.current = location.key;
    targetEl.scrollIntoView({ block: "start", behavior: "auto" });

    const frame = requestAnimationFrame(() => {
      if (targetEl.isConnected) {
        targetEl.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key, location.pathname, location.state, historyAction]);

  // Move keyboard/screen-reader focus to the primary landmark on explicit route
  // transitions without stealing focus during history Back/Forward restoration,
  // section-targeted CTA arrivals, or language/theme/query-only updates.
  useEffect(() => {
    if (previousPathnameRef.current === location.pathname) return undefined;
    previousPathnameRef.current = location.pathname;

    if (historyAction === "POP") return undefined;
    const scrollTarget =
      typeof location.state?.scrollTarget === "string"
        ? location.state.scrollTarget
        : null;
    if (scrollTarget && document.getElementById(scrollTarget)) return undefined;

    const frame = requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.state, historyAction]);

  const isRouteLoading = navigation.state === "loading";

  return (
    <div className="layout-shell" ref={shellRef} data-history={historyAction}>
      <a href="#main-content" className="skip-link">
        {locale.navigation.skipToContent}
      </a>

      <Navbar />
      {!canSnapshot && (
        <Suspense fallback={null}>
          <PageCurtain curtainRef={curtainRef} pathname={location.pathname} />
        </Suspense>
      )}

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

      {/* History-entry-keyed scroll restoration (default location.key) ensures
          explicit PUSH navigations open cleanly at top while Back/Forward
          restores each entry's saved scroll position. Category filters opt into
          preventScrollReset via setSearchParams. */}
      <ScrollRestoration />
    </div>
  );
}
