import { useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { EXPLORE_NAV_ITEMS } from "@/shared/routes/navigation";
import { ROUTES, PROJECT_CATALOGUE_STATE } from "@/shared/routes/routePaths";
import { useLanguage } from "@/shared/contexts/languageContext";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import ScanText from "@/shared/motion/ScanText";
import WorldArtwork from "./WorldArtwork";
import "./five-worlds.css";

export default function FiveWorlds() {
  const { locale, profile } = useLanguage();
  const { hero, worlds } = locale.home;
  const nav = locale.navigation;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useMotionPreference();
  const items = EXPLORE_NAV_ITEMS;
  const item = items[index];
  const [first, ...rest] = profile.displayName.split(" ");
  const step = direction => setIndex(i => (i + items.length + direction) % items.length);
  return (
    <section className="worlds" aria-labelledby="hero-heading" data-world={item.key}>
      <div className="world-stage">
        <div className="world-copy">
          <p className="world-status"><i aria-hidden="true" />{profile.availabilityLabel}</p>
          <h1 id="hero-heading" aria-label={profile.fullName}>
            <ScanText text={first} />
            <ScanText text={rest.join(" ")} last />
          </h1>
          <p className="world-role">{hero.roleSubtitle}</p>
          <p className="world-intro">{worlds.intro} <em>{worlds.emphasis}</em></p>
          <div className="world-actions">
            <Link to={ROUTES.development} state={PROJECT_CATALOGUE_STATE}>{hero.primaryCta}<ArrowUpRight /></Link>
            <Link to={ROUTES.contact}>{nav.contact}<ArrowRight /></Link>
          </div>
        </div>
        <div className="world-view">
          <WorldArtwork world={item.key} paused={paused} />
          <div className="world-caption">
            <Link to={item.to}>
              <span aria-live="polite" aria-atomic="true">{item.index} / {nav.disciplines[item.key].shortLabel}</span>
              <ArrowUpRight size={16} />
            </Link>
            <div className="world-controls">
              <button aria-label={worlds.prev} onClick={() => step(-1)}><ArrowLeft /></button>
              {!reduced && <button aria-label={paused ? worlds.play : worlds.pause} onClick={() => setPaused(p => !p)}>
                {paused ? <Play /> : <Pause />}
              </button>}
              <button aria-label={worlds.next} onClick={() => step(1)}><ArrowRight /></button>
            </div>
          </div>
        </div>
      </div>
      <nav className="world-index" aria-label={nav.mobileDisciplinesHeading}>
        {items.map(({key,to,index: number}, i) =>
          <Link key={key} to={to} data-selected={i === index}
            onPointerEnter={e => { if (e.pointerType === "mouse") setIndex(i); }}
            onFocus={() => setIndex(i)}>
            <span>{number}</span>{nav.disciplines[key].shortLabel}<ArrowUpRight size={18} />
          </Link>
        )}
      </nav>
    </section>
  );
}
