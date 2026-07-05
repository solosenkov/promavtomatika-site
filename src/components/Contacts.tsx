import { Mail, MapPin, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';

const contactEndpoint =
  import.meta.env.VITE_CONTACT_ENDPOINT || 'https://api.promavtomatika.site:8443/contact';

export function Contacts() {
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('Заявка отправлена. Мы свяжемся с вами в ближайшее время.');
      form.reset();
    } catch {
      setStatus('Не удалось отправить заявку. Напишите напрямую в Telegram или на почту.');
    } finally {
      setIsSubmitting(false);
    }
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
            <a href="mailto:nuzhe@yandex.ru">
              <Mail size={20} />
              nuzhe@yandex.ru
            </a>
            <a href="https://t.me/solosenkoff">
              <Send size={20} />
              @solosenkoff
            </a>
            <span>
              <MapPin size={20} />
              Россия, г. Орёл
            </span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            className="contact-form__trap"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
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
            Описание задачи
            <textarea
              name="message"
              rows={5}
              placeholder="Коротко расскажите, что нужно сделать"
              required
            />
          </label>
          <button className="button button--primary button--large" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Отправляем' : 'Отправить заявку'}
          </button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  );
}
