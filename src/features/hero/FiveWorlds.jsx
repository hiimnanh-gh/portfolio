import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { formatTemplate } from "@/content";
import { EXPLORE_NAV_ITEMS } from "@/shared/routes/navigation";
import { useLanguage } from "@/shared/contexts/languageContext";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import { useScrollMotion } from "@/shared/hooks/useScrollMotion";
import {
  hasCompletedHomeIntro,
  markHomeIntroCompleted,
} from "@/shared/motion/transitionConfig";
import HeroName from "./HeroName";
import HeroActions from "./HeroActions";
import WorldArtwork from "./WorldArtwork";
import "./five-worlds.css";

export default function FiveWorlds() {
  const { lang, locale, profile } = useLanguage();
  const { hero, worlds } = locale.home;
  const nav = locale.navigation;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [returningHome] = useState(() => hasCompletedHomeIntro());
  const [introPlayed, setIntroPlayed] = useState(() => hasCompletedHomeIntro());
  const reduced = useMotionPreference();
  const sectionRef = useRef(null);

  const items = EXPLORE_NAV_ITEMS;
  const item = items[index];
  const [first, ...rest] = profile.displayName.split(" ");
  const second = rest.join(" ");

  const step = useCallback(
    (direction) => setIndex((i) => (i + items.length + direction) % items.length),
    [items.length]
  );

  // Trigger the signature entrance once per session on initial homepage mount
  // (returning home via NA logo settles cleanly without replaying the full entrance).
  useEffect(() => {
    if (reduced || returningHome) {
      markHomeIntroCompleted();
      return undefined;
    }
    const id = requestAnimationFrame(() => {
      setIntroPlayed(true);
      markHomeIntroCompleted();
    });
    return () => cancelAnimationFrame(id);
  }, [reduced, returningHome]);

  // Subtle imperative scroll choreography: ease Hero artwork prominence as the
  // visitor scrolls toward Featured Projects (zero React rerenders, disabled on reduced motion).
  const handleScroll = useCallback((snap) => {
    const node = sectionRef.current;
    if (!node) return;
    const height = Math.max(420, node.offsetHeight || window.innerHeight);
    const progress = Math.max(0, Math.min(1, snap.scrollY / (height * 0.85)));
    node.style.setProperty("--hero-scroll", progress.toFixed(3));
  }, []);

  useScrollMotion(handleScroll, !reduced);

  const worldCounter = formatTemplate(worlds.counterTemplate, {
    current: item.index,
    total: String(items.length).padStart(2, "0"),
  });
  const worldDescription = worlds.descriptions?.[item.key] ?? "";

  return (
    <section
      ref={sectionRef}
      className="worlds"
      aria-labelledby="hero-heading"
      data-world={item.key}
      data-intro={reduced || returningHome ? "settled" : introPlayed ? "play" : "ready"}
    >
      <div className="world-stage">
        <div className="world-copy">
          <div className="world-meta-bar">
            <p className="world-status">
              <i aria-hidden="true" />
              <span>{profile.availabilityLabel}</span>
            </p>
            <span className="world-datum-rule" aria-hidden="true" />
          </div>

          <HeroName
            firstWord={first}
            secondWord={second}
            fullName={profile.fullName}
            lang={lang}
            reducedMotion={reduced}
          />

          <p className="world-role">{hero.roleSubtitle}</p>
          <p className="world-intro">
            {worlds.intro} <em>{worlds.emphasis}</em>
          </p>

          <HeroActions
            primaryLabel={hero.primaryCta}
            secondaryLabel={nav.contact}
          />
        </div>

        <div className="world-view">
          <div className="world-stage-head" aria-hidden="true">
            <span className="world-stage-code tabular-nums-mono">{worldCounter}</span>
            <span className="world-stage-line" />
            <span className="world-stage-desc">{worldDescription}</span>
          </div>

          <WorldArtwork world={item.key} paused={paused} onStep={step} />

          <div className="world-caption">
            <Link
              to={item.to}
              vtWorld={item.key}
              vtOrigin={`world-caption-${item.key}`}
              className="world-caption-link"
            >
              <span aria-live="polite" aria-atomic="true">
                {item.index} / {nav.disciplines[item.key].shortLabel}
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            <div className="world-controls">
              <button
                type="button"
                aria-label={worlds.prev}
                onClick={() => step(-1)}
              >
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
              {!reduced && (
                <button
                  type="button"
                  aria-pressed={paused}
                  aria-label={paused ? worlds.play : worlds.pause}
                  onClick={() => setPaused((p) => !p)}
                >
                  {paused ? (
                    <Play size={16} aria-hidden="true" />
                  ) : (
                    <Pause size={16} aria-hidden="true" />
                  )}
                </button>
              )}
              <button
                type="button"
                aria-label={worlds.next}
                onClick={() => step(1)}
              >
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <nav className="world-index" aria-label={nav.mobileDisciplinesHeading}>
        {items.map(({ key, to, index: number }, i) => (
          <Link
            key={key}
            to={to}
            vtWorld={key}
            vtOrigin={`world-index-${key}`}
            data-selected={i === index ? "true" : "false"}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setIndex(i);
            }}
            onFocus={() => setIndex(i)}
          >
            <span className="tabular-nums-mono">{number}</span>
            <strong>{nav.disciplines[key].shortLabel}</strong>
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
