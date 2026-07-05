import { Check } from 'lucide-react';
import { services } from '../data/siteData';

export function Services() {
  return (
    <section className="section section-pad section--muted" id="services">
      <div className="container">
        <div className="section-heading section-heading--wide">
          <span className="section-kicker">Услуги</span>
          <h2>Что мы делаем</h2>
          <p>
            Собираем цифровые инструменты вокруг реальных процессов: от первого контакта с клиентом
            до внутренней отчётности и поддержки.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <div className="service-card__top">
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{service.title}</h3>
                </div>
                <p>{service.text}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
