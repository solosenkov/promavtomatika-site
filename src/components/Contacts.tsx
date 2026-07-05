import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';

export function Contacts() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    console.info('Заявка с сайта:', Object.fromEntries(formData.entries()));
    setStatus('Заявка подготовлена. После подключения обработчика форма будет отправлять данные.');
    event.currentTarget.reset();
  };

  return (
    <section className="contacts section-pad" id="contacts">
      <div className="container contacts-grid">
        <div className="contacts-copy">
          <span className="section-kicker">Контакты</span>
          <h2>Свяжитесь с нами и расскажите о своей задаче</h2>
          <p>
            Опишите, что нужно привести в порядок: сайт, заявки, CRM, отчёты, интеграции или
            внутренний процесс. Мы предложим понятный первый шаг.
          </p>

          <div className="contact-list">
            <a href="mailto:info@prom.avto-digital.ru">
              <Mail size={20} />
              info@prom.avto-digital.ru
            </a>
            <a href="https://t.me/prom.avto_digital">
              <Send size={20} />
              @prom.avto_digital
            </a>
            <a href="tel:+79000000000">
              <Phone size={20} />
              +7 (900) 000-00-00
            </a>
            <span>
              <MapPin size={20} />
              Россия, г. Орёл
            </span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Имя
            <input
              name="name"
              type="text"
              placeholder="Как к вам обращаться"
              autoComplete="name"
              required
            />
          </label>
          <label>
            Организация
            <input
              name="company"
              type="text"
              placeholder="Название компании или учреждения"
              autoComplete="organization"
            />
          </label>
          <div className="form-row">
            <label>
              E-mail
              <input
                name="email"
                type="email"
                placeholder="mail@example.ru"
                autoComplete="email"
                required
              />
            </label>
            <label>
              Телефон
              <input
                name="phone"
                type="tel"
                placeholder="+7 900 000-00-00"
                autoComplete="tel"
              />
            </label>
          </div>
          <label>
            Описание задачи
            <textarea
              name="message"
              rows={5}
              placeholder="Коротко расскажите, что нужно сделать"
              required
            />
          </label>
          <button className="button button--primary button--large" type="submit">
            Отправить заявку
          </button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  );
}
