import { cases } from '../data/siteData';

export function Cases() {
  return (
    <section className="section section-pad" id="cases">
      <div className="container">
        <div className="section-heading section-heading--wide">
          <span className="section-kicker">Практика</span>
          <h2>Кейсы</h2>
          <p>
            Примеры проектов, где важны аккуратная структура, понятное управление и быстрый запуск
            без лишнего технологического шума.
          </p>
        </div>

        <div className="cases-grid">
          {cases.map((caseItem) => {
            const Icon = caseItem.icon;
            return (
              <article className="case-card" key={caseItem.title}>
                <div className="case-card__head">
                  <div className="case-logo">
                    <Icon size={24} />
                  </div>
                </div>
                <h3>{caseItem.title}</h3>
                <h4>{caseItem.subtitle}</h4>
                <p>{caseItem.text}</p>
                {caseItem.url && (
                  <a className="case-card__link" href={caseItem.url} target="_blank" rel="noreferrer">
                    Смотреть проект
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
