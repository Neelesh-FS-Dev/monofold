import { homeTeamCards, homeTeamPortraits } from '../../data/homeTeam';

export function HomeTeam() {
  return (
    <section className="bg-dark">
      <div className="th-wrap">
        <div className="team-name-wrap">
          <div
            data-wf--subtitle-slip--variant="color-white"
            className="subtitle-slip subtitle w-variant-c59f5906-e8ab-454f-c89b-beebd4c41610"
          >
            <div className="partner-image-list">
              <div>{'meet the team \u2014 meet the team \u2014 '}</div>
              <div>{'meet the team \u2014 meet the team \u2014 '}</div>
              <div>{'meet the team \u2014 meet the team \u2014 '}</div>
              <div>{'meet the team \u2014 meet the team \u2014 '}</div>
            </div>
            <div className="partner-image-list">
              <div>{'meet the team \u2014 meet the team \u2014 '}</div>
              <div>{'meet the team \u2014 meet the team \u2014 '}</div>
              <div>{'meet the team \u2014 meet the team \u2014 '}</div>
              <div>{'meet the team \u2014 meet the team \u2014 '}</div>
            </div>
          </div>
          <div className="th-team-list">
            {homeTeamCards.map((card, index) => {
              const avatar = <img src="/images/ar.png" loading="lazy" alt="ar" className="th-arhv" />;
              return (
                <a
                  key={card.slug}
                  href={`/team/${card.slug}`}
                  className={`th-team-item _${index + 1} w-inline-block`}
                >
                  {card.avatarFirst && avatar}
                  <div className="th-team-name">{card.name}</div>
                  <div className="pm-dot-2 white te"></div>
                  <div className="th-team-position">{card.position}</div>
                  {!card.avatarFirst && avatar}
                </a>
              );
            })}
          </div>
        </div>
        <div className="team-image-wrap">
          {homeTeamPortraits.map((name, index) => (
            <img
              key={name}
              src={`/images/${name}.webp`}
              loading="eager"
              sizes="(max-width: 802px) 100vw, 802px"
              srcSet={`/images/${name}-p-500.webp 500w, /images/${name}-p-800.webp 800w, /images/${name}.webp 802w`}
              alt="member"
              className={`th-image _${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
