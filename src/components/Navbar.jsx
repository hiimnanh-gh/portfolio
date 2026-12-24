import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, House, Menu, X, Globe2 } from "lucide-react";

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

function HanoiTime({ lang }) {
  const clock = useRef(null);
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", second: "2-digit",
    });
    const update = () => { clock.current.textContent = formatter.format(new Date()); };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="hanoi-time">
      <Globe2 size={15} /> {lang === "vi" ? "Hà Nội" : "Hanoi"}, VN <time ref={clock} />
    </span>
  );
}

export default function Navbar({ content, profileMeta, lang, onLanguageChange, onOpenCv }) {
  const { meta } = content;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const trigger = useRef(null);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const sections = ["hero", ...meta.nav.map(({ href }) => href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const footer = document.querySelector("footer");
    const visible = new Set();
    const footerThreshold = 0.98; // Allow fractional pixels at the scroll limit.
    let atEnd = false;

    // Allow 4px tolerance below the 68px header. The short contact section
    // may never reach that line, so track the end of the footer as well.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === footer) atEnd = entry.intersectionRatio >= footerThreshold;
        else if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const current = atEnd ? sections.at(-1) : sections.find(section => visible.has(section));
      setActiveId(current?.id ?? (sections.at(-1)?.getBoundingClientRect().top < 72 ? "contact" : "hero"));
    }, { rootMargin: "-72px 0px 0px", threshold: [0, footerThreshold] });

    sections.forEach(section => observer.observe(section));
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, [meta.nav]);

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

  const chapters = [{ href: "#hero", label: lang === "vi" ? "Giới thiệu" : "Intro" }, ...meta.nav];
  const links = meta.nav.map(({ href, label }) => (
    <SectionLink key={href} href={href} onNavigate={() => setMobileMenuOpen(false)}
      aria-current={activeId === href.slice(1) ? "location" : undefined}>
      {label}
    </SectionLink>
  ));

  return (
    <header className="mast" onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMobileMenuOpen(false);
    }}>
      <div className="mast-row">
        <SectionLink href="#hero" aria-label={profileMeta.fullName} className="signature" onNavigate={() => setMobileMenuOpen(false)}>
          <svg viewBox="0 0 66 34" width="54" aria-hidden="true" fill="currentColor">
            <path d="M1 33 8 1h8l9 19 4-19h8l-7 32h-8L13 14 9 33Zm32 0L50 1h9l6 32h-8l-1-7H45l-4 7Zm15-14h7l-1.5-10Z" fillRule="evenodd" />
          </svg>
          <span>Portfolio <b>/</b> 2026</span>
        </SectionLink>
        <div className="chapter-track" aria-hidden="true">
          {chapters.map(({ href, label }, index) => (
            <span key={href} data-current={href === "#" + activeId}>
              <b>0{index}</b> {label}
            </span>
          ))}
        </div>
        <HanoiTime lang={lang} />
        <div className="mast-tools">
          <div role="group" aria-label={meta.langSwitchLabel}>
            {["vi", "en"].map(code => (
              <button key={code} lang={code} aria-pressed={lang === code} onClick={() => onLanguageChange(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a href={profileMeta.githubUrl} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} /></a>
          <button ref={trigger} className="menu-trigger" aria-expanded={mobileMenuOpen} aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? meta.menuCloseLabel : meta.menuOpenLabel}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav className="chapter-dock" aria-label={lang === "vi" ? "Điều hướng chính" : "Main navigation"}>
        <SectionLink href="#hero" aria-current={activeId === "hero" ? "location" : undefined}
          aria-label={lang === "vi" ? "Trang đầu" : "Home"}><House size={18} /></SectionLink>
        {links}
        <button type="button" onClick={onOpenCv}>{meta.cvButtonLabel} <ArrowUpRight size={16} /></button>
      </nav>
      {mobileMenuOpen && (
        <div aria-hidden="true" className="fixed inset-x-0 bottom-0 top-[68px] bg-ink-primary/30"
          onPointerDown={(event) => event.preventDefault()} onClick={closeMenu} />
      )}
      <nav id="mobile-nav" hidden={!mobileMenuOpen}>
        {links}
        <button type="button" onClick={() => { closeMenu(); onOpenCv(); }}>{meta.cvButtonLabel} <ArrowUpRight size={18} /></button>
      </nav>
      <ReadingProgress />
    </header>
  );
}
