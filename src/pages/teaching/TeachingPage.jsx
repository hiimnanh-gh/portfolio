import { useCallback, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/shared/motion/MotionLinks";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { useLanguage } from "@/shared/contexts/languageContext";
import { getExperienceView, getTeachingView } from "@/content";
import { getTeachingLabLocale } from "@/content/locales/teachingLabs";
import { ROUTES } from "@/app/routes/routePaths";
import {
  generateArtworkModel,
  getDefaultParams,
  normalizeParams,
} from "@/features/teaching/creative-coding/drawingAlgorithms";
import TeachingHero from "@/features/teaching/hero/TeachingHero";
import CreativeCodingLab from "@/features/teaching/creative-coding/CreativeCodingLab";
import LearningLab from "@/features/teaching/learning-lab/LearningLab";
import LearningRoadmap from "@/features/teaching/courses/LearningRoadmap";
import CourseExplorer from "@/features/teaching/courses/CourseExplorer";
import TeachingExperience from "@/features/teaching/experience/TeachingExperience";
import "./teaching-page.css";

export default function TeachingPage() {
  const { lang } = useLanguage();
  const { reducedMotion } = useAdaptiveMotion();
  const teachingView = getTeachingView(lang);
  const experienceList = getExperienceView(lang);
  const instructorRole =
    experienceList.find((item) => item.id === "programming-instructor") ?? experienceList[0];
  const t = getTeachingLabLocale(lang);

  // Shared Creative Coding state between Teaching Hero (lightweight SVG preview)
  // and Chapter 01 Creative Coding Playground (full high-DPI Canvas)
  const [preset, setPreset] = useState("flower");
  const [params, setParams] = useState(() => getDefaultParams("flower"));
  const [paletteId, setPaletteId] = useState("cobalt-violet");
  const [speed, setSpeed] = useState(1);
  const [seeded, setSeeded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const model = useMemo(
    () => generateArtworkModel(preset, params, { seeded, seed: 2026 }),
    [preset, params, seeded]
  );

  const [visibleSteps, setVisibleSteps] = useState(() => model.totalSteps);
  const safeVisibleSteps = Math.min(visibleSteps, model.totalSteps);

  // Unified Interactive Learning Lab active mode
  const [activeLabTab, setActiveLabTab] = useState("visual");

  const jumpToSection = useCallback(
    (sectionId) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      target.scrollIntoView({
        block: "start",
        behavior: reducedMotion ? "auto" : "smooth",
      });
      requestAnimationFrame(() => {
        if (target.isConnected) {
          target.focus({ preventScroll: true });
        }
      });
    },
    [reducedMotion]
  );

  const handleSelectPreset = useCallback((nextPreset) => {
    const nextParams = getDefaultParams(nextPreset);
    const nextModel = generateArtworkModel(nextPreset, nextParams, { seeded: false });
    setPreset(nextPreset);
    setParams(nextParams);
    setIsPlaying(false);
    setVisibleSteps(nextModel.totalSteps);
  }, []);

  const handleParamChange = useCallback(
    (key, value) => {
      setIsPlaying(false);
      setParams((prev) => {
        const next = normalizeParams(preset, { ...prev, [key]: value });
        const nextModel = generateArtworkModel(preset, next, { seeded, seed: 2026 });
        setVisibleSteps(nextModel.totalSteps);
        return next;
      });
    },
    [preset, seeded]
  );

  const handleResetPlayground = useCallback(() => {
    const defaults = getDefaultParams(preset);
    const nextModel = generateArtworkModel(preset, defaults, { seeded: false });
    setIsPlaying(false);
    setSeeded(false);
    setSpeed(1);
    setParams(defaults);
    setVisibleSteps(nextModel.totalSteps);
  }, [preset]);

  const handleTryFromRoadmap = useCallback(
    (labTab) => {
      if (labTab) setActiveLabTab(labTab);
      jumpToSection("learning-lab");
    },
    [jumpToSection]
  );

  return (
    <div className="studio-body teaching-page">
      {/* Chapter 00 — Teaching Hero */}
      <TeachingHero
        heroCopy={t.hero}
        creativeCopy={t.creativeCoding}
        preset={preset}
        params={params}
        model={model}
        paletteId={paletteId}
        onSelectPreset={handleSelectPreset}
        onParamChange={handleParamChange}
        onJumpToSection={jumpToSection}
      />

      {/* Chapter 01 — Creative Coding Playground */}
      <CreativeCodingLab
        copy={t.creativeCoding}
        preset={preset}
        params={params}
        model={model}
        visibleSteps={safeVisibleSteps}
        isPlaying={isPlaying}
        paletteId={paletteId}
        speed={speed}
        seeded={seeded}
        onSelectPreset={handleSelectPreset}
        onParamChange={handleParamChange}
        onPaletteChange={setPaletteId}
        onSpeedChange={setSpeed}
        onToggleSeeded={() => setSeeded((prev) => !prev)}
        onSetPlaying={setIsPlaying}
        onSetVisibleSteps={setVisibleSteps}
        onReset={handleResetPlayground}
      />

      {/* Chapter 02 — Unified 4-Mode Interactive Learning Lab */}
      <LearningLab
        activeTab={activeLabTab}
        onChangeTab={setActiveLabTab}
        localeTeaching={t}
      />

      {/* Chapter 03 — Learning Journey & Subject Explorer */}
      <section
        id="learning-journey"
        className="teach-section journey-section"
        aria-labelledby="learning-journey-heading"
        data-reveal="editorial"
      >
        <header className="teach-section-head">
          <p className="teach-kicker tabular-nums-mono">{t.roadmap.kicker}</p>
          <h2 id="learning-journey-heading" className="teach-section-title">
            {t.roadmap.heading}
          </h2>
          <p className="teach-section-lead">{t.roadmap.lead}</p>
        </header>

        <LearningRoadmap copy={t.roadmap} onTryLab={handleTryFromRoadmap} />
        <CourseExplorer copy={t.courses} />
      </section>

      {/* Chapter 04 — Verified Teaching Experience & Method */}
      <TeachingExperience
        copy={t.experience}
        teachingView={teachingView}
        instructorRole={instructorRole}
      />

      {/* Chapter 05 — Teaching -> Creative Arts Continuity & Pathways */}
      <aside className="teach-closing" aria-labelledby="teaching-closing-heading" data-reveal="editorial">
        <div className="teach-closing-copy">
          <p className="teach-kicker tabular-nums-mono">{t.closing.kicker}</p>
          <h2 id="teaching-closing-heading" className="teach-closing-title">
            {t.closing.heading}
          </h2>
          <p className="teach-closing-body">{t.closing.body}</p>

          <ol className="teach-chain tabular-nums-mono" aria-label={t.closing.kicker}>
            {t.closing.chain.map((step, i) => (
              <li key={step}>
                <span>{step}</span>
                {i < t.closing.chain.length - 1 && <span className="teach-chain-arrow" aria-hidden="true">→</span>}
              </li>
            ))}
          </ol>
        </div>

        <nav className="teach-closing-links" aria-label={t.closing.kicker}>
          <Link to={ROUTES.creative} vtWorld="creative" className="teach-closing-link teach-closing-link--primary">
            <span>{t.closing.links.creative}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to={ROUTES.robotics} vtWorld="robotics" className="teach-closing-link">
            <span>{t.closing.links.robotics}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to={ROUTES.development} vtWorld="development" className="teach-closing-link">
            <span>{t.closing.links.development}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to={ROUTES.contact} className="teach-closing-link">
            <span>{t.closing.links.contact}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </nav>
      </aside>
    </div>
  );
}
