import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { siteConfig } from '../data/siteConfig';
import { translations } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { LinkedInIcon } from './LinkedInIcon';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { language } = useLanguage();

  const navLinks = [
    { to: '/', label: translations.nav.home[language] },
    { to: '/about', label: translations.nav.about[language] },
    { to: '/services', label: translations.nav.services[language] },
    { to: '/contact', label: translations.nav.contact[language] },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand-col">
            <Link to="/" aria-label="Mo.Co Construction Home" className="site-footer__logo-link">
              <BrandLogo tone="dark" size="md" />
            </Link>
            <p className="site-footer__desc">{translations.footer.description[language]}</p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">{translations.footer.navHeading[language]}</h3>
            <ul className="site-footer__links">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">{translations.footer.contactHeading[language]}</h3>
            <ul className="site-footer__contact-list">
              <li>
                <a href={siteConfig.contact.phoneHref} className="site-footer__contact-item">
                  <Phone size={15} aria-hidden="true" />
                  <span dir="ltr">{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={siteConfig.contact.emailHref} className="site-footer__contact-item">
                  <Mail size={15} aria-hidden="true" />
                  <span dir="ltr">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <span className="site-footer__contact-item">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{siteConfig.contact.location[language]}</span>
                </span>
              </li>
              <li>
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__contact-item"
                >
                  <LinkedInIcon size={15} />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {CURRENT_YEAR} {siteConfig.brandName}. {translations.footer.copyright[language]}
          </p>
          <p className="site-footer__location-tag datum-label datum-label--localized">
            {siteConfig.contact.location[language]}
          </p>
        </div>
      </div>
    </footer>
  );
}
