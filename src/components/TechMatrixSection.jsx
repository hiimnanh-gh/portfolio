import RevealSection from "./RevealSection";

export default function TechMatrixSection({ capabilities, credentials }) {
  return (
    <RevealSection
      id="capabilities"
      ariaLabelledBy="capabilities-heading"
      className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
    >
      {/* Capabilities — Architectural Spec Table / Matrix */}
      <div>
        <h2
          id="capabilities-heading"
          className="font-sans text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl"
        >
          {capabilities.heading}
        </h2>

        <div className="mt-8 divide-y divide-hairline border-b border-t border-hairline">
          {capabilities.groups.map((group, index) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="flex min-w-0 items-baseline gap-3.5 md:col-span-5">
                <span
                  aria-hidden="true"
                  className="tabular-nums-mono shrink-0 text-xs font-medium text-blueprint"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold text-ink-primary sm:text-lg">
                  {group.title}
                </h3>
              </div>

              <ul className="flex min-w-0 flex-wrap items-center gap-2 md:col-span-7">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="tabular-nums-mono rounded-studio-sm border border-hairline bg-sheet px-2.5 py-1 text-xs text-ink-primary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Credentials — Horizontal Drafting Strip (no rounded card boxes) */}
      <div
        id="credentials"
        aria-labelledby="credentials-heading"
        className="mt-14 scroll-mt-[68px] lg:mt-16"
      >
        <h3
          id="credentials-heading"
          className="font-sans text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[1.65rem]"
        >
          {credentials.heading}
        </h3>

        <div className="mt-6 grid grid-cols-1 divide-y divide-hairline border-b border-t border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
          {credentials.items.map((item) => (
            <article
              key={item.id}
              className="min-w-0 py-6 md:px-6 first:md:pl-0 last:md:pr-0"
            >
              <p className="tabular-nums-mono flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <span className="font-medium text-blueprint">{item.period}</span>
                <span aria-hidden="true" className="text-hairline">/</span>
                <span className="text-ink-muted">{item.institution}</span>
              </p>

              <h4 className="mt-2.5 text-lg font-semibold tracking-[-0.015em] text-ink-primary">
                {item.title}
              </h4>

              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
                {item.description}
              </p>

              {Array.isArray(item.tags) && item.tags.length > 0 && (
                <ul className="tabular-nums-mono mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                  {item.tags.map((tag) => (
                    <li key={tag} className="inline-flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 shrink-0 bg-hairline" />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
