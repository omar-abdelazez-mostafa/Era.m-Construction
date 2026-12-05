import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';
import './Navbar.css';

export function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const { pathname } = useLocation();
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { to: '/', label: translations.nav.home[language], end: true },
    { to: '/about', label: translations.nav.about[language] },
    { to: '/services', label: translations.nav.services[language] },
    { to: '/contact', label: translations.nav.contact[language] },
  ];

  const langSwitchLabel =
    language === 'ar' ? translations.nav.switchToEn : translations.nav.switchToAr;

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="Mo.Co Construction Home">
            <BrandLogo tone="dark" size="sm" />
          </Link>

          <nav className="site-nav" aria-label="Primary Navigation">
            <ul className="site-nav__list">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              onClick={toggleLanguage}
              className="lang-toggle"
              aria-label={translations.nav.switchAria[language]}
            >
              <Globe size={15} aria-hidden="true" />
              <span>{langSwitchLabel}</span>
            </button>

            <Button as="link" to="/contact" variant="primary" size="sm" className="site-header__cta">
              {translations.nav.cta[language]}
            </Button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? translations.nav.menuClose[language] : translations.nav.menuOpen[language]
              }
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (rendered outside sticky header so position:fixed anchors to viewport) */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}
        hidden={!mobileOpen}
      >
        <nav aria-label="Mobile Navigation" className="container mobile-drawer__inner">
          <ul className="mobile-drawer__list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer__footer">
            <Button as="link" to="/contact" variant="primary" size="lg" fullWidth>
              {translations.nav.cta[language]}
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
