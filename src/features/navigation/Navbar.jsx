import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import {
  ArrowUpRight,
  ChevronDown,
  Compass,
  Globe2,
  Mail,
  Menu,
  User,
  X,
} from "lucide-react";
import { useLanguage } from "@/shared/contexts/languageContext";
import ThemeSwitch from "@/shared/ui/ThemeSwitch/ThemeSwitch";
import {
  ROUTES,
  isDevelopmentPath,
  isExplorePath,
} from "@/shared/routes/routePaths";

const EXPLORE_ITEMS = [
  { key: "development", to: ROUTES.development, index: "01" },
  { key: "robotics", to: ROUTES.robotics, index: "02" },
  { key: "embedded", to: ROUTES.embedded, index: "03" },
  { key: "teaching", to: ROUTES.teaching, index: "04" },
  { key: "creative", to: ROUTES.creative, index: "05" },
];

function NavLabel({ icon, label, index }) {
  const Icon = icon;
  return (
    <span className="nav-label">
      <span className="nav-index" aria-hidden="true">
        <b>{index}</b>
        <Icon size={16} strokeWidth={2} />
      </span>
      <span className="nav-window">
        <span>{label}</span>
      </span>
      <svg
        className="nav-trace"
        aria-hidden="true"
        viewBox="0 0 100 8"
        preserveAspectRatio="none"
      >
        <path pathLength="1" d="M1 6H16L21 2H79L84 6H99" />
      </svg>
    </span>
  );
}

function ReadingProgress({ pathname }) {
  const barRef = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = null;

    function paint() {
      frame = null;
      if (!barRef.current) return;
      const page = document.documentElement;
      const range = page.scrollHeight - page.clientHeight;
      const ratio = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      barRef.current.style.transform = `scaleX(${ratio})`;
    }

    function schedule() {
      if (frame === null) frame = requestAnimationFrame(paint);
    }

    function stop() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    }

    function sync() {
      stop();
      if (motion.matches) {
        if (barRef.current) barRef.current.style.transform = "scaleX(0)";
        return;
      }
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();
    }

    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      stop();
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      ref={barRef}
      className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--orange)] motion-reduce:hidden"
    />
  );
}

function HanoiTime({ city, countryCode, timezone }) {
  const clock = useRef(null);
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    let timer = null;
    const update = () => {
      if (clock.current) clock.current.textContent = formatter.format(new Date());
    };
    const sync = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
      if (document.hidden) return;
      update();
      timer = setInterval(update, 1000);
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      if (timer !== null) clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [timezone]);
  return (
    <span className="hanoi-time">
      <Globe2 size={15} aria-hidden="true" /> {city}, {countryCode}{" "}
      <time ref={clock} />
    </span>
  );
}

export default function Navbar() {
  const { lang, setLanguage, locale, profile } = useLanguage();
  const navCopy = locale.navigation;
  const location = useLocation();

  const currentRouteKey = `${location.pathname}${location.search}`;
  const [openMobileRoute, setOpenMobileRoute] = useState(null);
  const [openExploreRoute, setOpenExploreRoute] = useState(null);

  const mobileMenuOpen = openMobileRoute === currentRouteKey;
  const exploreOpen = openExploreRoute === currentRouteKey;

  const mobileTriggerRef = useRef(null);
  const exploreTriggerRef = useRef(null);
  const exploreWrapRef = useRef(null);
  const exploreItemRefs = useRef([]);

  const exploreActive = isExplorePath(location.pathname);
  const devActive = isDevelopmentPath(location.pathname);

  function closeMobileMenu({ restoreFocus = false } = {}) {
    setOpenMobileRoute(null);
    if (restoreFocus) {
      mobileTriggerRef.current?.focus({ preventScroll: true });
    }
  }

  function closeExploreMenu({ restoreFocus = false } = {}) {
    setOpenExploreRoute(null);
    if (restoreFocus) {
      exploreTriggerRef.current?.focus({ preventScroll: true });
    }
  }

  // Handle Escape & viewport resize for mobile drawer.
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const desktop = window.matchMedia("(min-width: 900px)");
    const onResize = () => setOpenMobileRoute(null);
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileMenu({ restoreFocus: true });
      }
    };
    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  // Handle Escape & outside click for Explore disclosure menu.
  useEffect(() => {
    if (!exploreOpen) return undefined;

    function onPointerDown(event) {
      if (exploreWrapRef.current && !exploreWrapRef.current.contains(event.target)) {
        setOpenExploreRoute(null);
      }
    }

    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeExploreMenu({ restoreFocus: true });
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [exploreOpen]);

  function handleExploreKeyDown(event) {
    if (!exploreOpen) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setOpenExploreRoute(currentRouteKey);
        requestAnimationFrame(() => exploreItemRefs.current[0]?.focus());
      }
      return;
    }

    const items = exploreItemRefs.current.filter(Boolean);
    if (!items.length) return;
    const currentIndex = items.indexOf(document.activeElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(currentIndex + 1 + items.length) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(currentIndex - 1 + items.length) % items.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  }

  function handleBrandClick() {
    setOpenMobileRoute(null);
    setOpenExploreRoute(null);
    if (location.pathname === ROUTES.home) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  }

  return (
    <header
      className="mast"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setOpenMobileRoute(null);
          setOpenExploreRoute(null);
        }
      }}
    >
      <div className="mast-row">
        <Link
          to={ROUTES.home}
          className="signature"
          onClick={handleBrandClick}
          aria-current={location.pathname === ROUTES.home ? "page" : undefined}
          aria-label={`${profile.fullName} ${navCopy.brandAriaSuffix}`}
        >
          <svg
            viewBox="0 0 72 48"
            width="66"
            height="44"
            aria-hidden="true"
            fill="currentColor"
          >
            <g className="na-glyph">
              <path d="M1 40 8 8H17L26 25 30 8H39L32 40H23L14 23 10 40Z" />
              <path d="M34 40 55 8H64L71 40H61L57 20 44 40Z" />
              <path fill="#fff4db" d="M48 40 53 32H58L59.5 40Z" />
            </g>
            <g className="na-return">
              <path d="M19 25 36 8 53 25H42L36 19 30 25Z" />
              <path fill="#fff4db" d="M26 35 36 25 46 35H39V41H33V35Z" />
              <g fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M1 32H11L17 38H22M71 32H61L55 38H50M1 17H11L20 8H24M71 17H61L52 8H48" />
                <circle cx="12" cy="24.5" r="2.4" />
                <circle cx="60" cy="24.5" r="2.4" />
              </g>
            </g>
            <path
              className="na-scan"
              stroke="#fff4db"
              strokeWidth="1.6"
              d="M1 1H71"
            />
          </svg>
          <span aria-hidden="true">
            <span>
              {navCopy.portfolioTag} <b>/</b> {navCopy.yearTag}
            </span>
            <span>
              {navCopy.home} <b>↑</b>
            </span>
          </span>
        </Link>

        <nav className="chapter-track" aria-label={navCopy.mainNavAria}>
          <NavLink to={ROUTES.about}>
            <NavLabel icon={User} label={navCopy.about} index="01" />
          </NavLink>

          <div
            ref={exploreWrapRef}
            className="nav-explore-wrap"
            onKeyDown={handleExploreKeyDown}
          >
            <button
              ref={exploreTriggerRef}
              type="button"
              className="nav-explore-trigger"
              data-active={exploreActive ? "true" : "false"}
              aria-expanded={exploreOpen}
              aria-haspopup="true"
              aria-controls="explore-menu"
              onClick={() =>
                setOpenExploreRoute((prev) =>
                  prev === currentRouteKey ? null : currentRouteKey
                )
              }
            >
              <NavLabel icon={Compass} label={navCopy.explore} index="02" />
              <ChevronDown
                size={14}
                aria-hidden="true"
                className="nav-explore-chevron"
              />
            </button>

            {exploreOpen && (
              <div
                id="explore-menu"
                role="region"
                aria-label={navCopy.exploreMenuAria}
                className="nav-explore-panel"
              >
                {EXPLORE_ITEMS.map((item, idx) => {
                  const discipline = navCopy.disciplines[item.key];
                  const isActive =
                    item.key === "development"
                      ? devActive
                      : location.pathname === item.to;

                  return (
                    <Link
                      key={item.key}
                      ref={(node) => {
                        exploreItemRefs.current[idx] = node;
                      }}
                      to={item.to}
                      aria-current={isActive ? "page" : undefined}
                      className="nav-explore-item"
                      onClick={() => setOpenExploreRoute(null)}
                    >
                      <span className="nav-explore-index" aria-hidden="true">
                        {item.index}
                      </span>
                      <span className="nav-explore-copy">
                        <span className="nav-explore-title">
                          {discipline.label}
                        </span>
                        <span className="nav-explore-desc">
                          {discipline.summary}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <NavLink to={ROUTES.contact}>
            <NavLabel icon={Mail} label={navCopy.contact} index="03" />
          </NavLink>
        </nav>

        <HanoiTime
          city={profile.city}
          countryCode={profile.countryCode}
          timezone={profile.timezone}
        />

        <div className="mast-tools">
          <div role="group" aria-label={navCopy.langSwitchAria}>
            {["vi", "en"].map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setLanguage(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <ThemeSwitch variant="menu" />
          <a
            href={profile.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            ref={mobileTriggerRef}
            type="button"
            className="menu-trigger"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileMenuOpen ? navCopy.menuCloseAria : navCopy.menuOpenAria
            }
            onClick={() =>
              setOpenMobileRoute((prev) =>
                prev === currentRouteKey ? null : currentRouteKey
              )
            }
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-x-0 bottom-0 top-[var(--header-height)] bg-black/45"
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => closeMobileMenu({ restoreFocus: true })}
        />
      )}

      <nav
        id="mobile-nav"
        aria-label={navCopy.mobileNavAria}
        hidden={!mobileMenuOpen}
      >
        <NavLink to={ROUTES.home} end onClick={() => setOpenMobileRoute(null)}>
          {navCopy.home}
        </NavLink>
        <NavLink to={ROUTES.about} onClick={() => setOpenMobileRoute(null)}>
          {navCopy.about}
        </NavLink>
        {EXPLORE_ITEMS.map((item) => {
          const discipline = navCopy.disciplines[item.key];
          const isCurrent =
            item.key === "development"
              ? devActive
              : location.pathname === item.to;
          return (
            <Link
              key={item.key}
              to={item.to}
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => setOpenMobileRoute(null)}
            >
              {discipline.label}
            </Link>
          );
        })}
        <NavLink to={ROUTES.contact} onClick={() => setOpenMobileRoute(null)}>
          {navCopy.contact}
        </NavLink>
        <a
          href={profile.contact.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </nav>
      <ReadingProgress pathname={location.pathname} />
    </header>
  );
}
