import { useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight, Bot, CircuitBoard, CodeXml, GraduationCap, Music2, ChevronLeft, ChevronRight } from "lucide-react";
import { EXPLORE_NAV_ITEMS, getActiveExploreKey } from "@/shared/routes/navigation";

const symbols = { development: CodeXml, robotics: Bot, embedded: CircuitBoard, teaching: GraduationCap, creative: Music2 };

export default function FooterExplorer({ pathname, nav, copy }) {
  const items = EXPLORE_NAV_ITEMS.filter(item => item.key !== getActiveExploreKey(pathname));
  const [index, setIndex] = useState(0);
  const entry = items[index];
  const info = nav.disciplines[entry.key];
  const Icon = symbols[entry.key];

  return (
    <section className="footer-explore" aria-label={copy.nextWorld}>
      <div className="footer-switch">
        <p>{copy.nextWorld}</p>
        <div>
          <button type="button" aria-label={copy.prev} onClick={() => setIndex(i => (i + items.length - 1) % items.length)}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label={copy.next} onClick={() => setIndex(i => (i + 1) % items.length)}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <Link className="footer-destination" to={entry.to} data-world={entry.key}>
          <span className="footer-symbol" aria-hidden="true"><Icon size={34} strokeWidth={1.5} /></span>
          <span key={entry.key}>{info.label}</span>
          <ArrowUpRight size={32} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
