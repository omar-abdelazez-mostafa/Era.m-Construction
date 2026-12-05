/**
 * Mo.Co Construction — Centralized Site Configuration
 * Edit this file to update contact details, logo asset path, or form backend endpoint.
 */

export type Language = 'ar' | 'en';

export const siteConfig = {
  brandName: 'Mo.Co Construction',
  brandSubtitle: {
    ar: 'للهندسة والاستشارات الإنشائية',
    en: 'Engineering & Consulting',
  },

  /**
   * LOGO REPLACEMENT:
   * When the final logo image is ready, save it in `public/images/logo.png` (or `.svg`)
   * and set `customLogoSrc: '/images/logo.png'`. Leave `null` to use the built-in wordmark.
   */
  customLogoSrc: '/images/logo.jpg' as string | null,

  contact: {
    phoneDisplay: '01279774376',
    phoneHref: 'tel:+201279774376',
    whatsappNumberIntl: '201279774376',
    email: 'mhmad.elbdry@gmail.com',
    emailHref: 'mailto:mhmad.elbdry@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/mohammadelbadry',
    location: {
      ar: 'سوهاج، مصر',
      en: 'Sohag, Egypt',
    },
  },

  experience: {
    totalYears: 8,
    siteExecutionYears: 6,
    structuralBimYears: 2,
  },

  /**
   * CONTACT FORM INTEGRATION:
   * To enable direct backend email delivery (e.g. via Formspree or your own API),
   * create a `.env` file in the project root with:
   * VITE_CONTACT_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
   */
  contactFormEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '',
};

export function buildWhatsAppUrl(lang: Language, customMessage?: string): string {
  const defaultMessages: Record<Language, string> = {
    ar: 'السلام عليكم، أرغب في الاستفسار وطلب استشارة هندسية من مكتب Mo.Co Construction.',
    en: 'Hello, I would like to inquire and request an engineering consultation from Mo.Co Construction.',
  };

  const text = encodeURIComponent(customMessage || defaultMessages[lang]);
  return `https://wa.me/${siteConfig.contact.whatsappNumberIntl}?text=${text}`;
}
