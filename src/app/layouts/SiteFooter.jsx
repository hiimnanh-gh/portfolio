import { useLocation } from "react-router";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Link, NavLink } from "@/shared/motion/MotionLinks";
import { getFooterColophon } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { useCopiedEmail, useToastActions } from "@/shared/contexts/toastContext";
import BrandLogo from "@/shared/brand/BrandLogo";
import ThemeSwitch from "@/shared/ui/ThemeSwitch/ThemeSwitch";
import LanguageSwitch from "@/features/navigation/components/LanguageSwitch";
import SoundSwitch from "@/features/navigation/components/SoundSwitch";
import HanoiClock from "@/features/footer/HanoiClock";
import FooterWordmark from "@/features/footer/FooterWordmark";
import { getFooterCopy, resolveFooterAccent } from "@/features/footer/footerAccent";
import { FOOTER_NAV_ITEMS } from "@/shared/routes/navigation";
import { PROJECT_CATALOGUE_STATE, ROUTES } from "@/shared/routes/routePaths";
import FooterExplorer from "./FooterExplorer";
import "./footer-explorer.css";

export default function SiteFooter() {
  const { lang, locale, profile } = useLanguage();
  const { pathname } = useLocation();
  const { copyEmail } = useToastActions();
  const copied = useCopiedEmail();

  const [user, domain] = profile.contact.email.split("@");
  const nav = locale.navigation;
  const colophon = getFooterColophon(lang);
  const fCopy = getFooterCopy(lang);
  const accent = resolveFooterAccent(pathname);
  const isContactRoute = pathname === ROUTES.contact;
  const currentYear = new Date().getFullYear();

  function handleBackToTop() {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduced ? "auto" : "smooth" });
    requestAnimationFrame(() => {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    });
  }

  function handleFooterBrandClick(event) {
    if (
      pathname === ROUTES.home &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      event.button === 0
    ) {
      event.preventDefault();
      handleBackToTop();
    }
  }

  return (
    <footer
      className="site-footer"
      data-footer-accent={accent}
      aria-label={nav.footerNavAria}
    >
      {/* Discipline-accent arrival horizon divider */}
      <div className="site-footer-horizon" aria-hidden="true" />

      <div className="site-footer-inner">
        {/* Contextual Closing CTA (never creates a Contact -> Contact loop) */}
        <section className="ft-closing-band" aria-labelledby="footer-closing-heading">
          <div className="ft-closing-copy">
            <p className="ft-closing-kicker tabular-nums-mono">
              {isContactRoute ? fCopy.contactClosingKicker : fCopy.closingKicker}
            </p>
            <h2 id="footer-closing-heading" className="ft-closing-title">
              {isContactRoute ? fCopy.contactClosingTitle : fCopy.closingTitle}
            </h2>
            <p className="ft-closing-lead">
              {isContactRoute ? fCopy.contactClosingLead : fCopy.closingLead}
            </p>
          </div>

          <div className="ft-closing-action">
            {isContactRoute ? (
              <Link
                to={ROUTES.development}
                state={PROJECT_CATALOGUE_STATE}
                vtWorld="development"
                className="ft-cta-btn ft-cta-btn--secondary"
              >
                <span>{fCopy.contactAltCta}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ) : (
              <Link to={ROUTES.contact} className="ft-cta-btn ft-cta-btn--primary">
                <span>{fCopy.closingCta}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            )}
          </div>
        </section>

        {/* Cross-World Next Discipline Switcher */}
        <FooterExplorer key={pathname} pathname={pathname} nav={nav} copy={locale.contact} />

        {/* Core 3-Column Navigation, Identity & Contact Grid */}
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <Link
              to={ROUTES.home}
              className="site-footer-logo"
              aria-label={nav.brandHomeAria}
              onClick={handleFooterBrandClick}
            >
              <BrandLogo variant="footer" name={profile.displayName} />
            </Link>
            <p className="site-footer-role">{profile.combinedTitle}</p>
            <p className="site-footer-colophon tabular-nums-mono">
              <span>{colophon}</span>
              <span aria-hidden="true"> · </span>
              <HanoiClock lang={lang} className="site-footer-clock" />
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
                    <NavLink to={item.to} end className="site-footer-link">
                      {label}
                    </NavLink>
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
              <li className="footer-email">
                <a href={profile.contact.emailHref} className="site-footer-link">
                  <Mail size={14} aria-hidden="true" />
                  <span>
                    {user}@<wbr />
                    {domain}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? locale.contact.copiedLabel : locale.contact.copyEmailLabel}
                  title={copied ? locale.contact.copiedLabel : locale.contact.copyEmailLabel}
                >
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                </button>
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
                    {channel.external && <ArrowUpRight size={13} aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Signature Interactive Typography Wordmark */}
        <FooterWordmark hint={fCopy.wordmarkHint} />

        {/* Bottom Legal, Synchronized Global Preferences & Back-to-Top */}
        <div className="site-footer-bottom">
          <div className="site-footer-legal">
            <p className="site-footer-copyright tabular-nums-mono">
              © {currentYear} {profile.fullName}
            </p>
            <p className="site-footer-credit">{fCopy.designedBy}</p>
          </div>

          <div
            className="site-footer-bottom-controls"
            role="group"
            aria-label={fCopy.prefsAria}
          >
            <LanguageSwitch compact />
            <SoundSwitch />
            <ThemeSwitch variant="segmented" />

            <button
              type="button"
              onClick={handleBackToTop}
              className="site-footer-top-btn tabular-nums-mono"
            >
              <ArrowUp size={15} aria-hidden="true" />
              <span>{fCopy.backToTop}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
