import { ArrowDownRight, BriefcaseBusiness } from 'lucide-react';
import { metrics } from '../data/siteData';

export function Hero() {
  return (
    <section className="hero section-pad" id="home">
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
          <img src="/hero-digital-systems.png" alt="" />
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
