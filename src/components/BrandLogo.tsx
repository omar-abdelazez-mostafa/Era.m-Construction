import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import './BrandLogo.css';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

/**
 * Temporary Replaceable Brand Wordmark for Mo.Co Construction.
 * Automatically renders the client's final logo image if `siteConfig.customLogoSrc` is set.
 */
export function BrandLogo({ tone = 'dark', size = 'md' }: BrandLogoProps) {
  const { language } = useLanguage();

  if (siteConfig.customLogoSrc) {
    return (
      <span className={`brand-logo brand-logo--${size}`}>
        <img
          src={siteConfig.customLogoSrc}
          alt={siteConfig.brandName}
          className="brand-logo__image"
        />
      </span>
    );
  }

  return (
    <span className={`brand-logo brand-logo--${tone} brand-logo--${size}`}>
      <span className="brand-logo__mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none">
          <rect x="1" y="1" width="34" height="34" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M8 26V10L18 19L28 10V26" stroke="currentColor" strokeWidth="2.1" strokeLinecap="square" />
          <line x1="8" y1="26" x2="28" y2="26" stroke="#C49B55" strokeWidth="1.8" />
        </svg>
      </span>
      <span className="brand-logo__text" dir="ltr">
        <span className="brand-logo__title">
          MO.CO <span className="brand-logo__accent">CONSTRUCTION</span>
        </span>
        <span className="brand-logo__sub" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          {siteConfig.brandSubtitle[language]}
        </span>
      </span>
    </span>
  );
}
