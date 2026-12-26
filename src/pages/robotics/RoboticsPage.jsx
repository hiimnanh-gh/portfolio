import { Link } from "@/shared/motion/MotionLinks";
import { ArrowRight, Info } from "lucide-react";
import ArmLab from "@/features/robot-simulation/ArmLab";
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
    <div className="studio-body robotics-route pb-16 sm:pb-24">
      <ArmLab copy={locale.robotics.arm} page={pageCopy} />
      <div id="motor-lab" tabIndex={-1}>
        <MotorShowcase
          copy={locale.home.motor}
          kicker={pageCopy.motorKicker}
          heading={pageCopy.motorHeading}
          lead={pageCopy.motorLead}
        />
      </div>
      <section id="teaching" tabIndex={-1} aria-labelledby="sensor-lab-heading">
        <SensorLab copy={locale.robotics} practice />
      </section>

      <section className="arm-context" aria-labelledby="robotics-context">
        <h2 id="robotics-context" className="text-3xl font-semibold tracking-tight">{robotics.positioning}</h2>
        <div className="my-6 grid gap-8 md:grid-cols-2">
          {[
            [pageCopy.confirmedHeading, robotics.confirmedExperience],
            [pageCopy.limitationsHeading, robotics.currentLimitations],
          ].map(([heading, items]) => (
            <div key={heading}>
              <h3 className="font-semibold">{heading}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-secondary">
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="flex items-start gap-3 border-t border-hairline pt-5 text-sm text-ink-secondary">
          <Info size={18} className="shrink-0" aria-hidden="true" />{robotics.simulationNote}
        </p>
        <div className="mt-6 flex flex-wrap gap-x-8">
          <Link to={ROUTES.teaching}>{pageCopy.teachingLinkLabel}<ArrowRight size={16} /></Link>
          <Link to={ROUTES.embedded}>{pageCopy.embeddedLinkLabel}<ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  );
}
