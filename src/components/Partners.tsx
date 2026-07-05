import { partners } from '../data/siteData';
import type { CSSProperties } from 'react';

function PartnerMark({ mark }: { mark: string }) {
  if (mark === 'tree') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 9 47 25H36l12 14H34v16h-4V39H16l12-14H17L32 9Z" />
      </svg>
    );
  }

  if (mark === 'table') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="31" r="17" />
        <path d="M22 31h20M32 21v20M18 50h28" />
      </svg>
    );
  }

  if (mark === 'allegro') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M13 42 31 14l20 36H39l-8-15-8 15H11l2-8Z" />
      </svg>
    );
  }

  if (mark === 'north') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 8 45 32H35v24h-6V32H19L32 8Z" />
        <path d="M16 48h32" />
      </svg>
    );
  }

  if (mark === 'ledger') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M18 14h28v36H18z" />
        <path d="M26 14v36M18 24h28M18 34h28M18 44h28" />
      </svg>
    );
  }

  if (mark === 'city') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M15 48V24h11v24M26 48V14h12v34M38 48V30h11v18M10 48h44" />
      </svg>
    );
  }

  if (mark === 'lab') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M25 12h14M29 12v17L16 51h32L35 29V12" />
        <path d="M22 43h20" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 16h12v12H18V16ZM34 16h12v12H34V16ZM18 32h12v12H18V32ZM34 32h12v12H34V32Z" />
      <path d="M30 22h4M24 28v4M40 28v4M30 38h4" />
    </svg>
  );
}

export function Partners() {
  const carouselItems = [...partners, ...partners];

  return (
    <section className="section section-pad section--compact section--muted">
      <div className="container">
        <div className="section-heading section-heading--wide">
          <span className="section-kicker">Клиенты</span>
          <h2>С кем мы работаем</h2>
          <p>Сотрудничаем с учреждениями и компаниями в разных регионах.</p>
        </div>

        <div className="partners-carousel" aria-label="Карусель логотипов клиентов">
          <div className="partners-track">
            {carouselItems.map((partner, index) => (
              <article
                className="partner-logo-card"
                key={`${partner.fullName}-${index}`}
                style={
                  {
                    '--partner-accent': partner.accent,
                    '--partner-surface': partner.surface,
                  } as CSSProperties
                }
              >
                <div className={`partner-logo-card__brand logo-style-${partner.logoStyle}`}>
                  <div className="partner-logo-card__mark" aria-hidden="true">
                    <PartnerMark mark={partner.mark} />
                  </div>
                  <div className="partner-logo-card__identity">
                    <strong>{partner.name}</strong>
                    <span>{partner.code}</span>
                  </div>
                </div>
                <div className="partner-logo-card__meta">
                  <p>{partner.descriptor}</p>
                  <small>{partner.fullName}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
