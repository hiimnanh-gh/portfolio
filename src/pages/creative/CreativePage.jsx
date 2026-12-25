import { formatTemplate, getCreativeView } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import Viewfinder from "@/features/creative-studio/Viewfinder";
import Piano from "@/features/creative-studio/Piano";
import "./creative.css";

function Credits({ title, items }) {
  return (
    <div className="art-credits">
      <h3>{title}</h3>
      <p>{items.join(" · ")}</p>
    </div>
  );
}

export default function CreativePage() {
  const { lang, locale } = useLanguage();
  const { music, photography, filmmaking, leadership, personalInterests } = getCreativeView(lang);
  const copy = locale.pages.creative;
  const since = (year, approximate = false) => formatTemplate(
    approximate ? locale.common.approxSinceYearTemplate : locale.common.sinceYearTemplate, { year }
  );

  return (
    <div className="studio-body creative-page">
      <header className="art-heading">
        <div>
          <p className="art-index">{copy.kicker}</p>
          <h1 id="creative-heading">{copy.rhythm} <em>{copy.light}</em></h1>
        </div>
        <p>{copy.intro}</p>
      </header>

      <Viewfinder copy={copy.studio} />

      <section className="art-spread art-music" aria-labelledby="art-music-heading">
        <div>
          <p className="art-index">01 / {music.favoriteGenres.join(" · ")}</p>
          <h2 id="art-music-heading">{copy.musicHeading}</h2>
          <p>{music.summary}</p>
          <Credits title={copy.instrumentsLabel} items={music.instruments.map(item => item.name)} />
          <Credits title={copy.activitiesLabel} items={music.activities} />
          <Credits title={copy.toolsLabel} items={music.tools} />
        </div>
        <Piano copy={copy.studio} />
      </section>

      <div className="art-spread art-film">
        <article>
          <p className="art-index">02 / {since(photography.sinceYear, photography.approximateStart)}</p>
          <h2>{copy.photographyHeading}</h2>
          <p>{photography.summary}</p>
          <Credits title={copy.photoGenresLabel} items={photography.genres} />
          <Credits title={copy.toolsLabel} items={photography.tools} />
        </article>
        <article>
          <p className="art-index">03 / {since(filmmaking.sinceYear)}</p>
          <h2>{copy.filmmakingHeading}</h2>
          <p>{filmmaking.summary}</p>
          <Credits title={copy.filmRolesLabel} items={filmmaking.roles} />
          <Credits title={copy.toolsLabel} items={filmmaking.tools} />
        </article>
      </div>

      <section className="art-spread art-club" aria-labelledby="creative-leadership-heading">
        <div>
          <p className="art-index">{leadership.periodLabel} / {formatTemplate(copy.membersBadgeTemplate, {
            members: leadership.approximateMembers,
          })}</p>
          <h2 id="creative-leadership-heading">{leadership.role}</h2>
        </div>
        <div>
          <ul>{leadership.responsibilities.map(text => <li key={text}>{text}</li>)}</ul>
          <Credits title={copy.interestsHeading} items={personalInterests} />
        </div>
      </section>
    </div>
  );
}
