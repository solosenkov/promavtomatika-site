import { Mail, Send } from 'lucide-react';
import { navItems } from '../data/siteData';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            Конструкторское бюро ПРОМАВТОМАТИКА — цифровая студия и IT-консалтинг. Делаем
            рабочие сайты, CRM и автоматизацию для бизнеса и бюджетных организаций.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Навигация в подвале">
          <strong>Разделы</strong>
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer-contacts">
          <strong>Контакты</strong>
          <a href="mailto:nuzhe@yandex.ru">
            <Mail size={16} />
            nuzhe@yandex.ru
          </a>
          <a href="https://t.me/solosenkoff">
            <Send size={16} />
            @solosenkoff
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Конструкторское бюро ПРОМАВТОМАТИКА</span>
        <span>Сайты, CRM, автоматизация</span>
      </div>
    </footer>
  );
}
