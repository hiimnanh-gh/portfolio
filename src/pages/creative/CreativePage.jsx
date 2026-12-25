import PageIntro from "@/shared/ui/PageIntro";
import { formatTemplate, getCreativeView } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";

export default function CreativePage() {
  const { lang, locale } = useLanguage();
  const creative = getCreativeView(lang);
  const copy = locale.pages.creative;
  const common = locale.common;

  const photoSince = creative.photography.approximateStart
    ? formatTemplate(common.approxSinceYearTemplate, {
        year: creative.photography.sinceYear,
      })
    : formatTemplate(common.sinceYearTemplate, {
        year: creative.photography.sinceYear,
      });

  const filmSince = formatTemplate(common.sinceYearTemplate, {
    year: creative.filmmaking.sinceYear,
  });

  return (
    <div className="studio-body pb-16 sm:pb-24">
      <PageIntro
        headingId="creative-heading"
        kicker={copy.kicker}
        title={copy.title}
        lead={copy.lead}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Music */}
        <article className="flex flex-col justify-between rounded-studio-md border border-hairline bg-sheet p-6">
          <div>
            <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-signal">
              01 // {copy.musicHeading}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink-primary">
              {copy.musicHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {creative.music.summary}
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <h3 className="tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  {copy.instrumentsLabel}
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-primary">
                  {creative.music.instruments.map((inst) => (
                    <li
                      key={inst.id}
                      className="flex items-center justify-between gap-2 border-b border-hairline/70 pb-1.5 last:border-b-0"
                    >
                      <span>{inst.name}</span>
                      {inst.sinceYear && (
                        <span className="tabular-nums-mono text-xs text-ink-muted">
                          {formatTemplate(common.sinceYearTemplate, {
                            year: inst.sinceYear,
                          })}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  {copy.activitiesLabel}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {creative.music.activities.map((activity) => (
                    <li
                      key={activity}
                      className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2.5 py-0.5 text-xs text-ink-secondary"
                    >
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  {copy.genresLabel} · {copy.toolsLabel}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {[...creative.music.favoriteGenres, ...creative.music.tools].map(
                    (tag) => (
                      <li
                        key={tag}
                        className="tabular-nums-mono rounded-studio-sm border border-hairline bg-paper px-2.5 py-0.5 text-xs text-ink-primary"
                      >
                        {tag}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>

          <p className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
            {copy.originalMusicNote}
          </p>
        </article>

        {/* Photography */}
        <article className="flex flex-col justify-between rounded-studio-md border border-hairline bg-sheet p-6">
          <div>
            <div className="tabular-nums-mono flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-[0.08em] text-signal">
                02 // {copy.photographyHeading}
              </span>
              <span className="text-ink-muted">{photoSince}</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink-primary">
              {copy.photographyHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {creative.photography.summary}
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <h3 className="tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  {copy.photoGenresLabel}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {creative.photography.genres.map((genre) => (
                    <li
                      key={genre}
                      className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2.5 py-0.5 text-xs text-ink-secondary"
                    >
                      {genre}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  {copy.toolsLabel}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {creative.photography.tools.map((tool) => (
                    <li
                      key={tool}
                      className="tabular-nums-mono rounded-studio-sm border border-hairline bg-paper px-2.5 py-0.5 text-xs text-ink-primary"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>

        {/* Filmmaking */}
        <article className="flex flex-col justify-between rounded-studio-md border border-hairline bg-sheet p-6">
          <div>
            <div className="tabular-nums-mono flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-[0.08em] text-signal">
                03 // {copy.filmmakingHeading}
              </span>
              <span className="text-ink-muted">{filmSince}</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink-primary">
              {copy.filmmakingHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {creative.filmmaking.summary}
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <h3 className="tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  {copy.filmContextLabel}
                </h3>
                <p className="mt-1.5 text-sm text-ink-primary">
                  {creative.filmmaking.context}
                </p>
              </div>

              <div>
                <h3 className="tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  {copy.filmRolesLabel}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {creative.filmmaking.roles.map((role) => (
                    <li
                      key={role}
                      className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2.5 py-0.5 text-xs text-ink-secondary"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  {copy.toolsLabel}
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {creative.filmmaking.tools.map((tool) => (
                    <li
                      key={tool}
                      className="tabular-nums-mono rounded-studio-sm border border-hairline bg-paper px-2.5 py-0.5 text-xs text-ink-primary"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Leadership & Personal Interests */}
      <section
        aria-labelledby="creative-leadership-heading"
        className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <article className="rounded-studio-md border border-hairline bg-sheet p-6 lg:col-span-7">
          <div className="tabular-nums-mono flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span>{creative.leadership.periodLabel}</span>
            <span>
              {formatTemplate(copy.membersBadgeTemplate, {
                members: creative.leadership.approximateMembers,
              })}
            </span>
          </div>
          <h2
            id="creative-leadership-heading"
            className="mt-3 text-xl font-semibold text-ink-primary"
          >
            {creative.leadership.role}
          </h2>
          <p className="mt-1 text-sm font-medium text-blueprint">
            {creative.leadership.organization}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {creative.leadership.summary}
          </p>
          <ul className="mt-4 space-y-2">
            {creative.leadership.responsibilities.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <div className="rounded-studio-md border border-hairline bg-sheet p-6 lg:col-span-5">
          <h3 className="text-lg font-semibold text-ink-primary">
            {copy.interestsHeading}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {creative.personalInterests.map((interest) => (
              <li
                key={interest}
                className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-3 py-1.5 text-xs text-ink-primary"
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
