import { ArrowDownRight, BriefcaseBusiness } from 'lucide-react';
import { metrics } from '../data/siteData';

export function Hero() {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section className="hero section-pad" id="home">
      <div className="hero-intro" aria-hidden="true">
        <div className="hero-intro__grid" />
        <svg className="hero-intro__drawing" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice">
          <g className="intro-airframe">
            <path className="intro-stroke intro-stroke--slow" d="M202 414 C342 328 492 286 650 292 C815 298 970 348 1138 438" />
            <path className="intro-stroke" d="M430 392 L610 232 L706 408 L936 310" />
            <path className="intro-stroke" d="M568 298 L664 408 L540 476" />
            <path className="intro-stroke" d="M776 344 L858 470 L1018 510" />
            <path className="intro-stroke intro-stroke--fine" d="M246 424 L544 424 M702 424 L1128 424" />
          </g>

          <g className="intro-modules">
            <rect className="intro-stroke" x="184" y="124" width="146" height="92" />
            <path className="intro-stroke intro-stroke--fine" d="M210 154 H304 M210 184 H276" />
            <rect className="intro-stroke" x="1030" y="154" width="192" height="118" />
            <path className="intro-stroke intro-stroke--fine" d="M1060 188 H1188 M1060 222 H1142 M1060 244 H1200" />
            <path className="intro-stroke" d="M330 170 H468 V292 M1030 214 H914 V330" />
          </g>

          <g className="intro-mechanics">
            <circle className="intro-stroke intro-stroke--slow" cx="748" cy="426" r="98" />
            <circle className="intro-stroke intro-stroke--fine" cx="748" cy="426" r="48" />
            <path className="intro-stroke intro-stroke--fine" d="M748 328 V524 M650 426 H846 M680 358 L816 494 M816 358 L680 494" />
            <path className="intro-stroke" d="M888 574 h250 v84 H888z M916 604 h78 M916 630 h154" />
          </g>

          <g className="intro-nodes">
            <circle cx="430" cy="392" r="6" />
            <circle cx="610" cy="232" r="6" />
            <circle cx="936" cy="310" r="6" />
            <circle cx="748" cy="426" r="7" />
            <circle cx="1138" cy="438" r="6" />
          </g>

          <g className="intro-labels">
            <text x="184" y="96">КБ-ПА / ЛИСТ 00</text>
            <text x="430" y="214">AIRFRAME CONTOUR</text>
            <text x="1030" y="132">RELAY MODULE</text>
            <text x="888" y="552">CONTROL BLOCK</text>
            <text x="112" y="714">ГОСТ 2.307 / МАСШТАБ 1:1</text>
          </g>
        </svg>
        <div className="hero-intro__title">
          <span>Конструкторское бюро цифровых систем</span>
          <strong>ПРОМАВТОМАТИКА</strong>
        </div>
      </div>
      <div className="hero-blueprint" aria-hidden="true">
        <span className="blueprint-line blueprint-line--h" />
        <span className="blueprint-line blueprint-line--v" />
        <span className="blueprint-line blueprint-line--short" />
        <span className="blueprint-corner blueprint-corner--one" />
        <span className="blueprint-corner blueprint-corner--two" />
        <span className="blueprint-axis blueprint-axis--one" />
        <span className="blueprint-axis blueprint-axis--two" />
        <span className="blueprint-circle blueprint-circle--one" />
        <span className="blueprint-circle blueprint-circle--two" />
        <span className="blueprint-dimension blueprint-dimension--one">
          <i />
          <b>2480</b>
        </span>
        <span className="blueprint-dimension blueprint-dimension--two">
          <i />
          <b>ГОСТ 2.307</b>
        </span>
        <span className="blueprint-zone blueprint-zone--top">01 02 03 04 05</span>
        <span className="blueprint-zone blueprint-zone--side">A B C D</span>
        <span className="blueprint-titleblock">
          <b>ПРОМАВТОМАТИКА</b>
          <i>СИСТЕМА / САЙТ / CRM</i>
          <em>МАСШТАБ 1:1</em>
        </span>
        <span className="blueprint-stamp">КБ-ПА / ЛИСТ 01</span>
        <span className="blueprint-label blueprint-label--one">SYS-04 / FLOW MAP</span>
        <span className="blueprint-label blueprint-label--two">R 12.8 / MODULE GRID</span>
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <BriefcaseBusiness size={16} />
            Конструкторское бюро цифровых систем
          </p>
          <h1>Цифровые решения для бизнеса и бюджетных организаций</h1>
          <p className="hero-lead">
            Создаём рабочие сайты, CRM и системы автоматизации для компаний, музеев, школ и
            сервисных предприятий. Без лишней сложной терминологии, с понятной архитектурой и
            прозрачными сроками.
          </p>

          <div className="hero-actions">
            <a className="button button--primary button--large" href="#contacts">
              Получить консультацию
              <ArrowDownRight size={18} />
            </a>
            <a className="button button--secondary button--large" href="#cases">
              Посмотреть кейсы
            </a>
          </div>

          <div className="metrics" aria-label="Ключевые показатели">
            {metrics.map((metric) => (
              <div className="metric-card" key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-label="Абстрактная схема цифровой системы">
          <img src={`${assetBase}hero-digital-systems.png`} alt="" />
          <div className="system-note system-note--top">
            <span>CRM</span>
            Заявки и статусы
          </div>
          <div className="system-note system-note--bottom">
            <span>API</span>
            Интеграции
          </div>
        </div>
      </div>
    </section>
  );
}
