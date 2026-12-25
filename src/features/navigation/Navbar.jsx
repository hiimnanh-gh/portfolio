import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, Globe2, House, Box, GraduationCap, Cpu, Mail } from "lucide-react";

const chapterIcons = {
  "#hero": House,
  "#works": Box,
  "#teaching": GraduationCap,
  "#capabilities": Cpu,
  "#contact": Mail,
};

function NavLabel({ href, label, index }) {
  const Icon = chapterIcons[href];
  return (
    <span className="nav-label">
      <span className="nav-index" aria-hidden="true">
        <b>0{index}</b>
        <Icon size={16} strokeWidth={2} />
      </span>
      <span className="nav-window"><span>{label}</span></span>
      <svg className="nav-trace" aria-hidden="true" viewBox="0 0 100 8" preserveAspectRatio="none">
        <path pathLength="1" d="M1 6H16L21 2H79L84 6H99" />
      </svg>
    </span>
  );
}

export function SectionLink({ href, onNavigate, ...props }) {
  function navigate(event) {
    event.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    onNavigate?.();
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    // Keep keyboard navigation at the destination without a second scroll.
    if (!target.hasAttribute("tabindex")) {
      target.tabIndex = -1;
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return <a {...props} href={href} onClick={navigate} />;
}

function ReadingProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = null;

    function paint() {
      frame = null;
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
      if (motion.matches) return;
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
  }, []);

  return <div aria-hidden="true" ref={barRef} className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--orange)] motion-reduce:hidden" />;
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
      <Globe2 size={15} /> {city}, {countryCode} <time ref={clock} />
    </span>
  );
}

export default function Navbar({ navCopy, profile, lang, onLanguageChange }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const trigger = useRef(null);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const sections = ["hero", ...navCopy.items.map(({ href }) => href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const footer = document.querySelector("footer");
    const visible = new Set();
    const footerThreshold = 0.98;
    let atEnd = false;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === footer) atEnd = entry.intersectionRatio >= footerThreshold;
        else if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const current = atEnd ? sections.at(-1) : sections.find((section) => visible.has(section));
      setActiveId(current?.id ?? (sections.at(-1)?.getBoundingClientRect().top < 72 ? "contact" : "hero"));
    }, { rootMargin: "-72px 0px 0px", threshold: [0, footerThreshold] });

    sections.forEach((section) => observer.observe(section));
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, [navCopy.items]);

  function closeMenu() {
    setMobileMenuOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const desktop = window.matchMedia("(min-width: 900px)");
    const onResize = () => setMobileMenuOpen(false);
    const onKey = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  const chapters = [{ href: "#hero", label: navCopy.introLabel }, ...navCopy.items];
  const links = navCopy.items.map(({ href, label }, index) => (
    <SectionLink
      key={href}
      href={href}
      onNavigate={() => setMobileMenuOpen(false)}
      aria-current={activeId === href.slice(1) ? "location" : undefined}
    >
      <NavLabel href={href} label={label} index={index + 1} />
    </SectionLink>
  ));

  return (
    <header
      className="mast"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setMobileMenuOpen(false);
        }
      }}
    >
      <div className="mast-row">
        <SectionLink
          href="#hero"
          className="signature"
          onNavigate={() => setMobileMenuOpen(false)}
          aria-label={`${profile.fullName} ${navCopy.brandAriaSuffix}`}
        >
          <svg viewBox="0 0 72 48" width="66" height="44" aria-hidden="true" fill="currentColor">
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
            <path className="na-scan" stroke="#fff4db" strokeWidth="1.6" d="M1 1H71" />
          </svg>
          <span aria-hidden="true">
            <span>{navCopy.portfolioTag} <b>/</b> {navCopy.yearTag}</span>
            <span>{navCopy.backToTop} <b>↑</b></span>
          </span>
        </SectionLink>

        <nav className="chapter-track" aria-label={navCopy.mainNavAria}>
          {chapters.map(({ href, label }, index) => (
            <SectionLink
              key={href}
              href={href}
              aria-current={href === `#${activeId}` ? "location" : undefined}
              onNavigate={() => setMobileMenuOpen(false)}
            >
              <NavLabel href={href} label={label} index={index} />
            </SectionLink>
          ))}
        </nav>

        <HanoiTime
          city={profile.city}
          countryCode={profile.countryCode}
          timezone={profile.timezone}
        />

        <div className="mast-tools">
          <div role="group" aria-label={navCopy.langSwitchAria}>
            {["vi", "en"].map((code) => (
              <button key={code} lang={code} aria-pressed={lang === code} onClick={() => onLanguageChange(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a href={profile.contact.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={16} />
          </a>
          <button
            ref={trigger}
            className="menu-trigger"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? navCopy.menuCloseAria : navCopy.menuOpenAria}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-x-0 bottom-0 top-[68px] bg-ink-primary/30"
          onPointerDown={(event) => event.preventDefault()}
          onClick={closeMenu}
        />
      )}

      <nav id="mobile-nav" hidden={!mobileMenuOpen}>
        {links}
        <a href={profile.contact.githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={18} />
        </a>
      </nav>
      <ReadingProgress />
    </header>
  );
}
