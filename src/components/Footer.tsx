import { Mail, Phone, Send } from 'lucide-react';
import { navItems } from '../data/siteData';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            ПромАвтоматика Digital Systems — цифровая студия и IT-консалтинг. Делаем рабочие
            сайты, CRM и автоматизацию для бизнеса и бюджетных организаций.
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
          <a href="mailto:info@prom.avto-digital.ru">
            <Mail size={16} />
            info@prom.avto-digital.ru
          </a>
          <a href="https://t.me/prom.avto_digital">
            <Send size={16} />
            @prom.avto_digital
          </a>
          <a href="tel:+79000000000">
            <Phone size={16} />
            +7 (900) 000-00-00
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 ПромАвтоматика Digital Systems</span>
        <span>Сайты, CRM, автоматизация</span>
      </div>
    </footer>
  );
}
