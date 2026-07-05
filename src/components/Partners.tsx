import { partners } from '../data/siteData';
import type { CSSProperties } from 'react';

function PartnerMark({ mark }: { mark: string }) {
  if (mark === 'tourism') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle className="mark-ghost" cx="32" cy="32" r="23" />
        <path d="M16 36c8-9 18-11 32-7" />
        <path d="M20 42c8-5 18-5 28 0" />
        <path className="mark-fill" d="M32 15 38 32 32 29 26 32 32 15Z" />
      </svg>
    );
  }

  if (mark === 'marketplace') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M18 24h28l-3 24H21L18 24Z" />
        <path d="M24 24c0-8 16-8 16 0" />
        <path className="mark-fill" d="M43 15h7v7h-7zM14 42h7v7h-7z" />
      </svg>
    );
  }

  if (mark === 'saas') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M16 18h32v20H16z" />
        <path d="M24 46h16M32 38v8" />
        <path className="mark-fill" d="M23 25h7v7h-7zM34 25h7v7h-7z" />
      </svg>
    );
  }

  if (mark === 'automation') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M15 20h34v24H15z" />
        <path d="M23 28h18M23 36h10" />
        <path className="mark-fill" d="M45 28h5v5h-5zM36 36h5v5h-5z" />
      </svg>
    );
  }

  if (mark === 'tree') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 9 47 25H36l12 14H34v16h-4V39H16l12-14H17L32 9Z" />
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
                <span className="partner-logo-card__zone" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')} / КБ-ПА
                </span>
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
