import { ArrowLeft, ArrowRight, CheckCircle2, Compass, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import './AboutPage.css';

export function AboutPage() {
  const { language } = useLanguage();
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  useDocumentMeta({
    title: translations.seo.about.title[language],
    description: translations.seo.about.description[language],
  });

  const { about } = translations;
  const { cta } = translations.home;

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero section--dark arch-grid-bg">
        <div className="container">
          <div className="page-hero__inner">
            <div className="page-hero__meta">
              <span className="page-hero__rule" aria-hidden="true" />
              <p className="page-hero__eyebrow datum-label datum-label--localized">
                {about.eyebrow[language]}
              </p>
            </div>
            <h1 className="page-hero__title">{about.title[language]}</h1>
            <p className="page-hero__lead">{about.lead[language]}</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section--ivory">
        <div className="container">
          <SectionHeader
            index={about.overviewSection.index}
            eyebrow={about.overviewSection.title[language]}
            title={about.overviewSection.title[language]}
            tone="light"
          />

          <div className="mission-grid">
            <Reveal>
              <article className="mission-card">
                <div className="mission-card__head">
                  <Compass size={20} className="mission-card__icon" aria-hidden="true" />
                  <h3 className="mission-card__title">
                    {about.overviewSection.missionTitle[language]}
                  </h3>
                </div>
                <p className="mission-card__text">
                  {about.overviewSection.missionText[language]}
                </p>
              </article>
            </Reveal>

            <Reveal delayMs={90}>
              <article className="mission-card">
                <div className="mission-card__head">
                  <ShieldCheck size={20} className="mission-card__icon" aria-hidden="true" />
                  <h3 className="mission-card__title">
                    {about.overviewSection.visionTitle[language]}
                  </h3>
                </div>
                <p className="mission-card__text">
                  {about.overviewSection.visionText[language]}
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Owner / Principal Consultant Experience */}
      <section className="section section--dark">
        <div className="container about-bg__grid">
          <Reveal className="about-bg__visual">
            <img
              src="/images/engineering-precision.jpg"
              alt={
                language === 'ar'
                  ? 'تفاصيل الهيكل الخرساني ونمذجة BIM'
                  : 'Reinforced concrete frame with BIM coordination grid'
              }
              loading="lazy"
              width={1024}
              height={768}
              className="about-bg__img"
            />
          </Reveal>

          <Reveal delayMs={80} className="about-bg__content">
            <SectionHeader
              index={about.backgroundSection.index}
              eyebrow={about.backgroundSection.eyebrow[language]}
              title={about.backgroundSection.title[language]}
              tone="dark"
            />
            <p className="about-bg__body">{about.backgroundSection.body[language]}</p>

            <div className="about-pillars">
              {about.backgroundSection.pillars.map((item, idx) => (
                <div key={idx} className="about-pillar">
                  <div className="about-pillar__top">
                    <span className="about-pillar__years datum-label">{item.years}</span>
                    <span className="about-pillar__unit">{item.unit[language]}</span>
                  </div>
                  <p className="about-pillar__detail">{item.detail[language]}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Engineering Values */}
      <section className="section section--ivory arch-grid-bg--light">
        <div className="container">
          <SectionHeader
            index={about.valuesSection.index}
            eyebrow={about.valuesSection.eyebrow[language]}
            title={about.valuesSection.title[language]}
            tone="light"
          />

          <div className="values-grid">
            {about.valuesSection.items.map((val, idx) => (
              <Reveal key={idx} delayMs={idx * 45}>
                <article className="value-card">
                  <div className="value-card__head">
                    <CheckCircle2 size={18} className="value-card__icon" aria-hidden="true" />
                    <h3 className="value-card__title">{val.title[language]}</h3>
                  </div>
                  <p className="value-card__desc">{val.desc[language]}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--charcoal">
        <div className="container about-cta">
          <div className="about-cta__copy">
            <h2 className="about-cta__title">{cta.title[language]}</h2>
            <p className="about-cta__desc">{cta.desc[language]}</p>
          </div>
          <div className="about-cta__actions">
            <Button as="link" to="/contact" variant="primary" size="lg">
              <span>{cta.primaryBtn[language]}</span>
              <ArrowIcon size={18} aria-hidden="true" />
            </Button>
            <Button as="link" to="/services" variant="secondary-dark" size="lg">
              <span>{translations.home.hero.secondaryCta[language]}</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
