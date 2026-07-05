import { audiences } from '../data/siteData';

export function WhoWeHelp() {
  return (
    <section className="section section-pad" id="audience">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">Фокус</span>
          <h2>Кому мы помогаем</h2>
        </div>

        <div className="audience-grid">
          {audiences.map((audience) => {
            const Icon = audience.icon;
            return (
              <article className="info-card" key={audience.title}>
                <div className="icon-box">
                  <Icon size={24} />
                </div>
                <h3>{audience.title}</h3>
                <p>{audience.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
