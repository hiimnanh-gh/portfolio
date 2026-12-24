import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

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

  return <div aria-hidden="true" ref={barRef} className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-blueprint motion-reduce:hidden" />;
}

export default function Navbar({ content, profileMeta, lang, onLanguageChange, onOpenCv }) {
  const { meta } = content;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const trigger = useRef(null);

  function closeMenu() {
    setMobileMenuOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const desktop = window.matchMedia("(min-width: 1280px)");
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

  const languages = (
    <div role="group" aria-label={meta.langSwitchLabel} className="tabular-nums-mono inline-flex rounded-studio-sm border border-hairline text-sm">
      {["vi", "en"].map((code) => (
        <button key={code} lang={code} aria-pressed={lang === code}
          onClick={() => onLanguageChange(code)}
          className="min-h-[44px] min-w-[44px] rounded-[5px] uppercase hover:bg-recessed aria-pressed:bg-blueprint aria-pressed:text-sheet">
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );

  const links = meta.nav.map(({ href, label }) => (
    <a key={href} href={href} onClick={() => setMobileMenuOpen(false)}
      className="flex min-h-[44px] items-center font-medium hover:text-blueprint hover:underline underline-offset-4">
      {label}
    </a>
  ));

  return (
    <header className="sticky top-0 z-40 h-[68px] border-b border-hairline bg-sheet"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMobileMenuOpen(false);
      }}>
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-8 lg:px-12">
        <a href="#hero" onClick={() => setMobileMenuOpen(false)}
          className="flex min-h-[44px] min-w-0 items-center gap-2 text-base font-bold tracking-tight min-[400px]:text-lg">
          <span aria-hidden="true" className="h-4 w-4 rotate-45 border-2 border-blueprint bg-blueprint shadow-[inset_0_0_0_3px_var(--bg-sheet)]" />
          {profileMeta.fullName}
        </a>
        <nav className="hidden gap-8 text-sm xl:flex">{links}</nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <div className="hidden min-[400px]:flex">{languages}</div>
          <button className="btn-primary hidden text-sm sm:inline-flex" onClick={onOpenCv}>
            {meta.cvButtonLabel} <ArrowUpRight size={16} />
          </button>
          <button ref={trigger} className="grid min-h-[44px] min-w-[44px] place-items-center xl:hidden"
            aria-expanded={mobileMenuOpen} aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? meta.menuCloseLabel : meta.menuOpenLabel}
            onClick={() => setMobileMenuOpen((open) => !open)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div aria-hidden="true" className="fixed inset-x-0 bottom-0 top-[68px] bg-ink-primary/30 xl:hidden"
          onPointerDown={(event) => event.preventDefault()} onClick={closeMenu} />
      )}
      <nav id="mobile-nav" hidden={!mobileMenuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-68px)] overflow-y-auto border-y border-hairline bg-sheet px-5 py-4 sm:px-8 xl:hidden">
        {links}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          <div className="min-[400px]:hidden">{languages}</div>
          <button className="btn-primary min-h-[44px]" onClick={() => { closeMenu(); onOpenCv(); }}>
            {meta.cvButtonLabel} <ArrowUpRight size={16} />
          </button>
        </div>
      </nav>
      <ReadingProgress />
    </header>
  );
}
