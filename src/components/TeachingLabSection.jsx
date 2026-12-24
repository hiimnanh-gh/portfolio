import RevealSection from "./RevealSection";

export default function TeachingLabSection({ teaching }) {
  return (
    <RevealSection
      id="teaching"
      ariaLabelledBy="teaching-heading"
      className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column — Editorial Pedagogical Narrative */}
        <div className="min-w-0 lg:col-span-6">
          <h2
            id="teaching-heading"
            className="font-sans text-3xl font-bold tracking-[-0.025em] text-ink-primary text-balance sm:text-4xl"
          >
            {teaching.heading}
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
            {teaching.lead}
          </p>

          <ol className="mt-8 divide-y divide-hairline border-b border-t border-hairline">
            {teaching.philosophyPoints.map((point, index) => (
              <li
                key={point}
                className="grid grid-cols-[auto_1fr] items-baseline gap-4 py-4"
              >
                <span
                  aria-hidden="true"
                  className="tabular-nums-mono text-xs font-medium text-blueprint"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed text-ink-primary sm:text-base">
                  {point}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Right Column — Architectural Learning Roadmap Sheet */}
        <div className="min-w-0 lg:col-span-6">
          <div className="surface-drafting-grid rounded-studio-md border border-hairline bg-sheet p-5 sm:p-6">
            {/* Inline Architectural Progression Schematic (uniform strokeWidth 1.5) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 92"
              fill="none"
              className="h-auto w-full"
            >
              {/* Hairline datum rails and vertical station ticks */}
              <line
                x1="12"
                y1="44"
                x2="348"
                y2="44"
                stroke="#D6D0C4"
                strokeWidth="1.5"
              />
              <line
                x1="54"
                y1="14"
                x2="54"
                y2="74"
                stroke="#D6D0C4"
                strokeWidth="1.5"
                strokeDasharray="2 3"
              />
              <line
                x1="180"
                y1="14"
                x2="180"
                y2="74"
                stroke="#D6D0C4"
                strokeWidth="1.5"
                strokeDasharray="2 3"
              />
              <line
                x1="306"
                y1="14"
                x2="306"
                y2="74"
                stroke="#D6D0C4"
                strokeWidth="1.5"
                strokeDasharray="2 3"
              />

              {/* Progression signal paths between stages */}
              <line
                x1="74"
                y1="44"
                x2="156"
                y2="44"
                stroke="#1B4965"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <path
                d="M151 39 L158 44 L151 49"
                stroke="#1B4965"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="204"
                y1="44"
                x2="282"
                y2="44"
                stroke="#1B4965"
                strokeWidth="1.5"
              />
              <path
                d="M277 39 L284 44 L277 49"
                stroke="#1B4965"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Stage 01: Sequence & Loop Logic Block Node */}
              <rect
                x="38"
                y="28"
                width="32"
                height="32"
                rx="4"
                fill="#FAF8F4"
                stroke="#1B4965"
                strokeWidth="1.5"
              />
              <rect
                x="46"
                y="36"
                width="16"
                height="16"
                rx="2"
                stroke="#1B4965"
                strokeWidth="1.5"
              />

              {/* Stage 02: Distance Sensor & Feedback Node */}
              <circle
                cx="180"
                cy="44"
                r="17"
                fill="#FAF8F4"
                stroke="#1B4965"
                strokeWidth="1.5"
              />
              <path
                d="M174 37 A9 9 0 0 1 174 51"
                stroke="#1B4965"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M180 34 A13 13 0 0 1 180 54"
                stroke="#1B4965"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="189"
                y1="36"
                x2="189"
                y2="52"
                stroke="#1B4965"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Stage 03: Active Capstone Milestone (Signal Vermilion) */}
              <circle
                cx="306"
                cy="44"
                r="18"
                fill="#FAF8F4"
                stroke="#B54624"
                strokeWidth="1.5"
              />
              <circle
                cx="306"
                cy="44"
                r="9"
                stroke="#B54624"
                strokeWidth="1.5"
              />
              <circle cx="306" cy="44" r="2.5" fill="#B54624" />
              <line
                x1="306"
                y1="21"
                x2="306"
                y2="26"
                stroke="#B54624"
                strokeWidth="1.5"
              />
              <line
                x1="306"
                y1="62"
                x2="306"
                y2="67"
                stroke="#B54624"
                strokeWidth="1.5"
              />

              {/* Station labels */}
              <text
                x="54"
                y="87"
                textAnchor="middle"
                fill="#636058"
                fontSize="10"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                L01
              </text>
              <text
                x="180"
                y="87"
                textAnchor="middle"
                fill="#636058"
                fontSize="10"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                L02
              </text>
              <text
                x="306"
                y="87"
                textAnchor="middle"
                fill="#B54624"
                fontSize="10"
                fontWeight="600"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                L03
              </text>
            </svg>

            {/* Readable HTML Progression Levels */}
            <ol className="mt-5 divide-y divide-hairline border-t border-hairline">
              {teaching.roadmapLevels.map((level, index) => {
                const isCapstone = index === teaching.roadmapLevels.length - 1;
                return (
                  <li
                    key={level.id}
                    className="grid grid-cols-[auto_1fr] items-baseline gap-4 py-4 last:pb-1"
                  >
                    <span
                      aria-hidden="true"
                      className={`tabular-nums-mono text-xs font-semibold ${
                        isCapstone ? "text-signal" : "text-blueprint"
                      }`}
                    >
                      {`L${String(index + 1).padStart(2, "0")}`}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold tracking-[-0.01em] text-ink-primary">
                        {level.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {level.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
