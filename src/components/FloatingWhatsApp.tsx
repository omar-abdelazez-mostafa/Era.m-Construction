import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { translations } from '../data/translations';
import './FloatingWhatsApp.css';

export function FloatingWhatsApp() {
  const { language } = useLanguage();

  return (
    <a
      href={buildWhatsAppUrl(language)}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label={translations.floatingWhatsapp.ariaLabel[language]}
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span className="floating-whatsapp__label">{translations.floatingWhatsapp.label[language]}</span>
    </a>
  );
}
