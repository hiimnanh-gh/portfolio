import { useLayoutEffect, useRef } from "react";
import { Link, NavLink } from "@/shared/motion/MotionLinks";
import { ArrowUpRight, X } from "lucide-react";
import BrandLogo from "@/shared/brand/BrandLogo";
import ThemeSwitch from "@/shared/ui/ThemeSwitch/ThemeSwitch";
import { EXPLORE_NAV_ITEMS } from "@/shared/routes/navigation";
import { ROUTES } from "@/shared/routes/routePaths";
import LanguageSwitch from "./LanguageSwitch";
import "../styles/mobile-navigation.css";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileNavigation({
  open,
  activeDisciplineKey,
  navCopy,
  profile,
  onClose,
  onNavigate,
  onBrandClick,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  // Lock background scroll, mark background landmarks inert, trap focus inside modal,
  // and always restore cleanly on close, route change, breakpoint change or unmount.
  useLayoutEffect(() => {
    if (!open || typeof document === "undefined") return undefined;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Include the skip link and header. Preserve any existing inert state.
    const dialog = dialogRef.current;
    const backgroundNodes = Array.from(dialog.parentElement.children).filter(
      node => node !== dialog && !node.inert
    );

    for (const node of backgroundNodes) {
      node.inert = true;
    }

    closeBtnRef.current?.focus({ preventScroll: true });

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose({ restoreFocusTo: "mobile" });
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      for (const node of backgroundNodes) {
        node.inert = false;
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label={navCopy.mobileNavAria}
      className="mobile-nav-overlay"
    >
      <div className="mobile-nav-surface">
        {/* Top bar */}
        <div className="mobile-nav-head">
          <Link
            to={ROUTES.home}
            className="mobile-nav-brand"
            aria-label={navCopy.brandHomeAria}
            onClick={() => {
              onBrandClick();
              onNavigate();
            }}
          >
            <BrandLogo variant="compact" showWordmark={false} />
            <span className="mobile-nav-brand-name">{profile.displayName}</span>
          </Link>

          <button
            ref={closeBtnRef}
            type="button"
            className="mobile-nav-close"
            aria-label={navCopy.menuCloseAria}
            onClick={() => onClose({ restoreFocusTo: "mobile" })}
          >
            <span className="tabular-nums-mono">{navCopy.mobileClose}</span>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable destination list */}
        <nav className="mobile-nav-body" aria-label={navCopy.mobileNavAria}>
          <ul className="mobile-nav-group">
            <li className="mobile-nav-row" style={{ "--row-delay": "30ms" }}>
              <NavLink
                to={ROUTES.home}
                end
                className="mobile-nav-link"
                onClick={onNavigate}
              >
                <span className="mobile-nav-index tabular-nums-mono" aria-hidden="true">
                  00
                </span>
                <span className="mobile-nav-label">{navCopy.home}</span>
                <ArrowUpRight size={17} aria-hidden="true" className="mobile-nav-arrow" />
              </NavLink>
            </li>
            <li className="mobile-nav-row" style={{ "--row-delay": "60ms" }}>
              <NavLink
                to={ROUTES.about}
                className="mobile-nav-link"
                onClick={onNavigate}
              >
                <span className="mobile-nav-index tabular-nums-mono" aria-hidden="true">
                  00
                </span>
                <span className="mobile-nav-label">{navCopy.about}</span>
                <ArrowUpRight size={17} aria-hidden="true" className="mobile-nav-arrow" />
              </NavLink>
            </li>
          </ul>

          <div className="mobile-nav-section-head">
            <p className="mobile-nav-kicker tabular-nums-mono">
              {navCopy.mobileDisciplinesHeading}
            </p>
            <span className="mobile-nav-divider" aria-hidden="true" />
          </div>

          <ul className="mobile-nav-group">
            {EXPLORE_NAV_ITEMS.map((item, idx) => {
              const discipline = navCopy.disciplines[item.key];
              const isCurrent = activeDisciplineKey === item.key;

              return (
                <li
                  key={item.key}
                  className="mobile-nav-row"
                  style={{ "--row-delay": `${90 + idx * 32}ms` }}
                >
                  <Link
                    to={item.to}
                    aria-current={isCurrent ? "page" : undefined}
                    data-discipline-row={item.discipline}
                    className="mobile-nav-link mobile-nav-link--discipline"
                    onClick={onNavigate}
                  >
                    <span
                      className="mobile-nav-index tabular-nums-mono"
                      aria-hidden="true"
                    >
                      {item.index}
                    </span>
                    <span className="mobile-nav-label">{discipline.label}</span>
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="mobile-nav-arrow"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mobile-nav-secondary">
            <NavLink
              to={ROUTES.contact}
              className="mobile-nav-link mobile-nav-link--compact"
              onClick={onNavigate}
            >
              <span className="mobile-nav-index tabular-nums-mono" aria-hidden="true">
                →
              </span>
              <span className="mobile-nav-label">{navCopy.contact}</span>
              <ArrowUpRight size={17} aria-hidden="true" className="mobile-nav-arrow" />
            </NavLink>

            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={navCopy.githubAria}
              className="mobile-nav-link mobile-nav-link--compact"
            >
              <span className="mobile-nav-index tabular-nums-mono" aria-hidden="true">
                ↗
              </span>
              <span className="mobile-nav-label">GitHub</span>
              <ArrowUpRight size={17} aria-hidden="true" className="mobile-nav-arrow" />
            </a>
          </div>
        </nav>

        {/* Bottom controls: Language & Theme */}
        <div className="mobile-nav-footer">
          <p className="mobile-nav-kicker tabular-nums-mono">
            {navCopy.mobileSettingsLabel}
          </p>
          <div className="mobile-nav-controls">
            <LanguageSwitch compact />
            <ThemeSwitch variant="segmented" />
          </div>
        </div>
      </div>
    </div>
  );
}
