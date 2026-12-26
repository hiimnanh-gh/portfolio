import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import SkillScope from "./SkillScope";
import RevealSection from "@/shared/motion/RevealSection";
import ScanText from "@/shared/motion/ScanText";
import {
  getCapabilityDisciplinesView,
  getSkillCategoriesView,
} from "@/content";
import "./capabilities.css";

function splitHeading(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [words[0] ?? "", ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function TechMatrixSection({ lang, copy }) {
  const headerRef = useRef(null);
  const inventoryId = useId();
  const [inventoryOpen, setInventoryOpen] = useState(false);
  const [revealed, setRevealed] = useState(() => {
    if (typeof IntersectionObserver !== "function") return true;
    return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  });

  useEffect(() => {
    if (revealed) return undefined;
    const node = headerRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, [revealed]);

  const disciplines = getCapabilityDisciplinesView(lang);
  const skillCategories = getSkillCategoriesView(lang);
  const [groupA, groupB] = splitHeading(copy.heading);

  return (
    <RevealSection
      id="capabilities"
      tabIndex={-1}
      showRule={false}
      ariaLabelledBy="capabilities-heading"
      className="scroll-mt-[var(--header-height)] py-12 sm:py-16 lg:py-20 focus:outline-none"
    >
      <div className="cap-section-inner">
        <div
          ref={headerRef}
          className="cap-heading-block"
          data-revealed={revealed ? "true" : "false"}
        >
          <p className="cap-kicker" aria-hidden="true">
            <span className="cap-kicker-code">03</span>
            <span className="cap-kicker-rule" />
            <span>{copy.kicker}</span>
          </p>

          <h2
            id="capabilities-heading"
            aria-label={copy.heading}
            className="cap-scan-title font-sans font-semibold text-ink-primary"
          >
            <ScanText text={groupA} />
            {groupB && <ScanText text={groupB} />}
          </h2>

          <p className="cap-profile-lead">{copy.lead}</p>
        </div>

        <SkillScope
          groups={disciplines}
          skillCategories={skillCategories}
          sculptureCopy={copy.sculpture}
          disciplineGroupAria={copy.disciplineGroupAria}
          contextCopy={copy.context}
        />

        {/* Progressive-Disclosure Full 6-Category Verified Technology Inventory */}
        <div className="cap-matrix-block">
          <div className="cap-matrix-bar">
            <h3 className="cap-matrix-heading tabular-nums-mono">
              {copy.skillMatrixHeading}
            </h3>

            <button
              type="button"
              className="cap-inventory-toggle tabular-nums-mono"
              aria-expanded={inventoryOpen}
              aria-controls={inventoryId}
              onClick={() => setInventoryOpen((prev) => !prev)}
            >
              <span>
                {inventoryOpen ? copy.hideInventoryBtn : copy.showInventoryBtn}
              </span>
              {inventoryOpen ? (
                <ChevronUp size={15} aria-hidden="true" />
              ) : (
                <ChevronDown size={15} aria-hidden="true" />
              )}
            </button>
          </div>

          {inventoryOpen && (
            <div
              id={inventoryId}
              className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {skillCategories.map((category) => (
                <div
                  key={category.id}
                  className="rounded-studio-md border border-hairline bg-sheet p-5"
                >
                  <h4 className="flex items-baseline justify-between gap-2 text-base font-semibold text-ink-primary">
                    <span>{category.title}</span>
                    <span className="tabular-nums-mono text-xs text-ink-muted">
                      {String(category.order).padStart(2, "0")}
                    </span>
                  </h4>
                  <div className="mt-3.5 space-y-3">
                    {category.tiers.map((tier) => (
                      <div key={tier.level}>
                        <p className="tabular-nums-mono text-[11px] font-medium uppercase tracking-[0.04em] text-ink-muted">
                          {tier.label}
                        </p>
                        <ul className="mt-1.5 flex flex-wrap gap-1.5">
                          {tier.items.map((skill) => (
                            <li
                              key={skill}
                              className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2 py-0.5 text-xs text-ink-secondary"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </RevealSection>
  );
}
