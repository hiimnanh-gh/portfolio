import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { formatTemplate, getFooterColophon } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import BrandLogo from "@/shared/brand/BrandLogo";
import ThemeSwitch from "@/shared/ui/ThemeSwitch/ThemeSwitch";
import { FOOTER_NAV_ITEMS } from "@/shared/routes/navigation";
import { ROUTES } from "@/shared/routes/routePaths";

function FooterLocalClock({ timezone }) {
  const timeRef = useRef(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
    });

    let timer = null;
    const update = () => {
      if (timeRef.current) {
        timeRef.current.textContent = formatter.format(new Date());
      }
    };

    const sync = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
      if (document.hidden) return;
      update();
      timer = window.setInterval(update, 30000);
    };

    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      if (timer !== null) clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [timezone]);

  return <time ref={timeRef} className="site-footer-clock tabular-nums-mono" />;
}

export default function SiteFooter() {
  const { lang, locale, profile } = useLanguage();
  const nav = locale.navigation;
  const colophon = getFooterColophon(lang);
  const copyright = formatTemplate(nav.footer.copyrightTemplate, {
    name: profile.fullName,
  });

  function handleBackToTop() {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <footer className="site-footer" aria-label={nav.footerNavAria}>
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <Link
              to={ROUTES.home}
              className="site-footer-logo"
              aria-label={nav.brandHomeAria}
            >
              <BrandLogo
                variant="footer"
                name={profile.displayName}
              />
            </Link>
            <p className="site-footer-role">{profile.combinedTitle}</p>
            <p className="site-footer-colophon tabular-nums-mono">
              <span>{colophon}</span>
              <span aria-hidden="true"> · </span>
              <FooterLocalClock timezone={profile.timezone} />
            </p>
          </div>

          <nav className="site-footer-nav" aria-label={nav.footerNavAria}>
            <p className="site-footer-heading tabular-nums-mono">
              {nav.footer.exploreHeading}
            </p>
            <ul className="site-footer-links">
              {FOOTER_NAV_ITEMS.map((item) => {
                const label = item.isDiscipline
                  ? nav.disciplines[item.key].shortLabel
                  : nav[item.key];
                return (
                  <li key={item.key}>
                    <Link to={item.to} className="site-footer-link">
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-footer-social">
            <p className="site-footer-heading tabular-nums-mono">
              {nav.footer.connectHeading}
            </p>
            <ul className="site-footer-links">
              <li>
                <a href={profile.contact.emailHref} className="site-footer-link">
                  <Mail size={14} aria-hidden="true" />
                  <span>{profile.contact.email}</span>
                </a>
              </li>
              {profile.socialLinks.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="site-footer-link"
                  >
                    <span>
                      {channel.id === "phone"
                        ? `${channel.label}: ${channel.displayValue}`
                        : channel.label}
                    </span>
                    {channel.external && (
                      <ArrowUpRight size={13} aria-hidden="true" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p className="site-footer-copyright tabular-nums-mono">
            {copyright}
          </p>

          <div className="site-footer-bottom-controls">
            <ThemeSwitch variant="segmented" />

            <button
              type="button"
              onClick={handleBackToTop}
              className="site-footer-top-btn tabular-nums-mono"
            >
              <ArrowUp size={15} aria-hidden="true" />
              <span>{nav.backToTop}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
