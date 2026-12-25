import { Link } from "react-router";
import { ArrowRight, Info } from "lucide-react";
import PageIntro from "@/shared/ui/PageIntro";
import MotorShowcase from "@/features/motor-3d/MotorShowcase";
import SensorLab from "@/features/robot-simulation/SensorLab";
import "@/features/teaching-roadmap/teaching.css";
import { getRoboticsView } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES } from "@/app/routes/routePaths";

export default function RoboticsPage() {
  const { lang, locale } = useLanguage();
  const robotics = getRoboticsView(lang);
  const pageCopy = locale.pages.robotics;

  return (
    <div className="studio-body pb-16 sm:pb-24">
      <PageIntro
        headingId="robotics-heading"
        kicker={pageCopy.kicker}
        title={pageCopy.title}
        lead={robotics.summary}
        badge={robotics.positioning}
        actions={
          <>
            <Link to={ROUTES.teaching} className="btn-secondary min-h-[44px]">
              <span>{pageCopy.teachingLinkLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to={ROUTES.embedded} className="btn-secondary min-h-[44px]">
              <span>{pageCopy.embeddedLinkLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* Confirmed Experience vs Honest Current Limitations */}
      <section
        aria-label={robotics.positioning}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        <div className="rounded-studio-md border border-hairline bg-sheet p-6">
          <h2 className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-blueprint">
            {pageCopy.confirmedHeading}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {robotics.confirmedExperience.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blueprint"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-studio-md border border-hairline bg-sheet p-6">
          <h2 className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-signal">
            {pageCopy.limitationsHeading}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {robotics.currentLimitations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Transparent Simulation Disclaimer */}
      <div className="mt-5 flex items-start gap-3 rounded-studio-md border border-blueprint/30 bg-recessed/70 p-4 text-sm text-ink-secondary">
        <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-blueprint" />
        <div>
          <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.06em] text-blueprint">
            {pageCopy.disclaimerHeading}
          </p>
          <p className="mt-1 leading-relaxed">{robotics.simulationNote}</p>
        </div>
      </div>

      {/* Standalone 3D Exploded Electric Motor reusing ./drive.js */}
      <div className="mt-10">
        <MotorShowcase
          copy={locale.home.motor}
          kicker={pageCopy.motorKicker}
          heading={pageCopy.motorHeading}
          lead={pageCopy.motorLead}
        />
      </div>

      {/* Generic Interactive Distance-Sensor Rover Simulation */}
      <section
        id="teaching"
        aria-label={pageCopy.sensorHeading}
        className="mt-12 rounded-studio-md px-0 py-10 sm:py-14"
      >
        <SensorLab copy={locale.robotics} />
      </section>
    </div>
  );
}
