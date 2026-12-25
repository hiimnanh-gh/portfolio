import { Link } from "react-router";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { formatTemplate, getFooterColophon } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import ThemeSwitch from "@/shared/ui/ThemeSwitch/ThemeSwitch";
import { FOOTER_NAV_ITEMS } from "@/app/routes/navigation";
import { ROUTES } from "@/app/routes/routePaths";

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
              aria-label={`${profile.fullName} ${nav.brandAriaSuffix}`}
            >
              <svg
                viewBox="0 0 72 48"
                width="36"
                height="24"
                aria-hidden="true"
                fill="currentColor"
              >
                <path d="M1 40 8 8H17L26 25 30 8H39L32 40H23L14 23 10 40Z" />
                <path d="M34 40 55 8H64L71 40H61L57 20 44 40Z" />
                <path fill="#fff4db" d="M48 40 53 32H58L59.5 40Z" />
              </svg>
              <span className="site-footer-name">{profile.displayName}</span>
            </Link>
            <p className="site-footer-role">{profile.combinedTitle}</p>
            <p className="site-footer-colophon tabular-nums-mono">{colophon}</p>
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
