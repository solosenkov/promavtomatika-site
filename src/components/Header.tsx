import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navItems } from '../data/siteData';
import { Logo } from './Logo';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('is-menu-open', isOpen);
    return () => document.body.classList.remove('is-menu-open');
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="container header-shell">
        <Logo />

        <nav className={`main-nav ${isOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="button button--primary nav-request" href="#contacts" onClick={closeMenu}>
            Оставить заявку
          </a>
        </nav>

        <a className="button button--primary header-cta" href="#contacts">
          Оставить заявку
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
