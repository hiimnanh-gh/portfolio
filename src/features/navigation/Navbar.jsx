import { useRef } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { useLocation } from "react-router";
import { ArrowUpRight } from "lucide-react";
import BrandLogo from "@/shared/brand/BrandLogo";
import ThemeSwitch from "@/shared/ui/ThemeSwitch/ThemeSwitch";
import { useLanguage } from "@/shared/contexts/languageContext";
import { getActiveExploreKey } from "@/shared/routes/navigation";
import { ROUTES, isExplorePath } from "@/shared/routes/routePaths";
import { useNavigationMenu } from "./hooks/useNavigationMenu";
import DesktopNavigation from "./components/DesktopNavigation";
import ExploreMenu from "./components/ExploreMenu";
import MobileNavigation from "./components/MobileNavigation";
import SoundSwitch from "./components/SoundSwitch";
import LanguageSwitch from "./components/LanguageSwitch";
import ReadingProgress from "./components/ReadingProgress";
import "./styles/navigation.css";

export default function Navbar() {
  const { locale, profile } = useLanguage();
  const navCopy = locale.navigation;
  const location = useLocation();

  const {
    headerRef,
    sentinelRef,
    exploreTriggerRef,
    mobileTriggerRef,
    isScrolled,
    exploreOpen,
    themeOpen,
    mobileOpen,
    closeAll,
    toggleExplore,
    setThemeOpen,
    toggleMobile,
  } = useNavigationMenu();

  const exploreFirstItemRef = useRef(null);

  const isHome = location.pathname === ROUTES.home;
  const exploreActive = isExplorePath(location.pathname);
  const activeDisciplineKey = getActiveExploreKey(location.pathname);

  function handleBrandClick(event) {
    closeAll();
    if (isHome) {
      // Prevent redundant history entry when already on / while preserving Ctrl/middle/Shift clicks
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
        event.preventDefault();
        const reduced =
          typeof window !== "undefined" &&
          window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }
    }
  }

  function handleExploreTriggerKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!exploreOpen) {
        toggleExplore();
      }
      requestAnimationFrame(() => {
        exploreFirstItemRef.current?.focus();
      });
    }
  }

  return (
    <>
      <div
        ref={sentinelRef}
        className="nav-scroll-sentinel"
        aria-hidden="true"
      />

      <header
        ref={headerRef}
        className="site-header"
        data-scrolled={isScrolled ? "true" : "false"}
        onBlur={(event) => {
          if (
            (exploreOpen || themeOpen) &&
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            closeAll();
          }
        }}
      >
        <div className="site-header-inner">
          <Link
            to={ROUTES.home}
            className="nav-brand-link"
            onClick={handleBrandClick}
            aria-current={isHome ? "page" : undefined}
            aria-label={navCopy.brandHomeAria}
          >
            <BrandLogo
              variant="navigation"
              interactive
              name={profile.displayName}
              hoverLabel={navCopy.backHome}
            />
          </Link>

          <DesktopNavigation
            navCopy={navCopy}
            exploreActive={exploreActive}
            exploreOpen={exploreOpen}
            exploreTriggerRef={exploreTriggerRef}
            onToggleExplore={toggleExplore}
            onExploreTriggerKeyDown={handleExploreTriggerKeyDown}
            onNavigate={() => closeAll()}
          />

          <div className="nav-tools">
            <LanguageSwitch />
            <SoundSwitch />

            <ThemeSwitch
              variant="menu"
              open={themeOpen}
              onOpenChange={setThemeOpen}
            />

            <span className="nav-tool-divider" aria-hidden="true" />

            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={navCopy.githubAria}
              className="nav-github-link"
            >
              <span className="nav-github-dot" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="nav-github-arrow"
              />
            </a>

            <button
              ref={mobileTriggerRef}
              type="button"
              className="nav-mobile-trigger"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileOpen ? navCopy.menuCloseAria : navCopy.menuOpenAria
              }
              onClick={toggleMobile}
            >
              <span className="nav-hamburger" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>

        <ExploreMenu
          open={exploreOpen}
          activeDisciplineKey={activeDisciplineKey}
          navCopy={navCopy}
          onClose={closeAll}
          onNavigate={() => closeAll()}
          firstItemRef={exploreFirstItemRef}
        />

        <ReadingProgress pathname={location.pathname} />
      </header>

      <MobileNavigation
        open={mobileOpen}
        activeDisciplineKey={activeDisciplineKey}
        navCopy={navCopy}
        profile={profile}
        onClose={closeAll}
        onNavigate={() => closeAll()}
        onBrandClick={() => {
          if (isHome) {
            const reduced =
              typeof window !== "undefined" &&
              window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
          }
        }}
      />
    </>
  );
}
