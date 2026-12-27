import {
  AudioLines,
  BriefcaseBusiness,
  CodeXml,
  Cpu,
  GraduationCap,
} from "lucide-react";

const STAMP_ICONS = {
  job: BriefcaseBusiness,
  web: CodeXml,
  teaching: GraduationCap,
  lab: Cpu,
  creative: AudioLines,
};

/**
 * Original personal NA Studio geometric stamp for Contact Postcard 2.0.
 * Strictly decorative artistic seal (never represents an official government postal mark).
 */
export default function PostcardStamp({ topicId, cityLabel, studioLabel }) {
  const Icon = STAMP_ICONS[topicId] ?? BriefcaseBusiness;

  return (
    <div className="pc-stamp" aria-hidden="true">
      <svg viewBox="0 0 92 48" className="pc-stamp-waves" fill="none" stroke="currentColor">
        {[10, 18, 26, 34].map((y) => (
          <path key={y} d={`M0 ${y} q9-5 18 0 t18 0 t18 0 t18 0 t18 0`} />
        ))}
      </svg>

      <div key={topicId} className="pc-stamp-seal">
        <span className="pc-stamp-top tabular-nums-mono">{studioLabel}</span>
        <Icon size={22} strokeWidth={1.55} />
        <span className="pc-stamp-bot tabular-nums-mono">{cityLabel}</span>
      </div>
    </div>
  );
}
