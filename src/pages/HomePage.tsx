import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { projectsData } from '../data/projectsData';
import { servicesData } from '../data/servicesData';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { translations } from '../data/translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Button } from '../components/Button';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import './HomePage.css';

export function HomePage() {
  const { language } = useLanguage();
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  useDocumentMeta({
    title: translations.seo.home.title[language],
    description: translations.seo.home.description[language],
  });

  const { hero, intro, services, whyUs, projects, cta } = translations.home;

  return (
    <>
      {/* 1. Architectural Hero Section */}
      <section className="hero section--dark arch-grid-bg">
        <div className="container hero__grid">
          <div className="hero__content">
            <div className="hero__eyebrow-row">
              <span className="hero__rule" aria-hidden="true" />
              <p className="hero__eyebrow datum-label datum-label--localized">
                {hero.eyebrow[language]}
              </p>
            </div>

            <h1 className="hero__headline">{hero.headline[language]}</h1>
            <p className="hero__subheadline">{hero.subheadline[language]}</p>

            <div className="hero__actions">
              <Button as="link" to="/contact" variant="primary" size="lg">
                <span>{hero.primaryCta[language]}</span>
                <ArrowIcon size={18} aria-hidden="true" />
              </Button>
              <Button as="link" to="/services" variant="secondary-dark" size="lg">
                <span>{hero.secondaryCta[language]}</span>
              </Button>
            </div>
          </div>

          <figure className="hero__visual">
            <div className="hero__frame">
              <img
                src="/images/hero-architecture.jpg"
                alt={
                  language === 'ar'
                    ? 'واجهة معمارية خرسانية حديثة بإضاءة هندسية دقيقة'
                    : 'Contemporary reinforced concrete building facade with linear architectural lighting'
                }
                width={1280}
                height={720}
                className="hero__img"
              />
              <div className="hero__corner hero__corner--tl" aria-hidden="true" />
              <div className="hero__corner hero__corner--br" aria-hidden="true" />
            </div>
            <figcaption className="hero__caption">
              <span className="datum-label datum-label--localized">
                {hero.visualCaption[language]}
              </span>
              <span className="datum-label">MO.CO // SOHAG</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. Company Introduction & Experience Ledger */}
      <section className="section section--ivory arch-grid-bg--light">
        <div className="container intro__grid">
          <Reveal className="intro__copy">
            <SectionHeader
              index={intro.index}
              eyebrow={intro.eyebrow[language]}
              title={intro.title[language]}
              tone="light"
            />
            <p className="intro__body">{intro.body[language]}</p>
            <div className="intro__link-wrap">
              <Link to="/about" className="intro__link">
                <span>{intro.linkLabel[language]}</span>
                <ArrowIcon size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="intro__ledger">
            <div className="experience-ledger">
              {intro.stats.map((stat, idx) => (
                <div key={idx} className="experience-ledger__row">
                  <div className="experience-ledger__metric">
                    <span className="experience-ledger__num datum-label">{stat.value}</span>
                    <span className="experience-ledger__unit">{stat.unit[language]}</span>
                  </div>
                  <p className="experience-ledger__label">{stat.label[language]}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Core Services Matrix */}
      <section className="section section--dark">
        <div className="container">
          <div className="services-overview__head">
            <SectionHeader
              index={services.index}
              eyebrow={services.eyebrow[language]}
              title={services.title[language]}
              subtitle={services.subtitle[language]}
              tone="dark"
            />
            <Button as="link" to="/services" variant="secondary-dark" size="md">
              <span>{services.viewAll[language]}</span>
              <ArrowIcon size={16} aria-hidden="true" />
            </Button>
          </div>

          <div className="services-matrix">
            {servicesData.map((service, idx) => (
              <Reveal key={service.id} delayMs={idx * 60} className="services-matrix__item">
                <article className="service-plate">
                  <div className="service-plate__top">
                    <span className="service-plate__code datum-label">{service.code}</span>
                    <span className="service-plate__line" aria-hidden="true" />
                  </div>
                  <h3 className="service-plate__title">{service.title[language]}</h3>
                  <p className="service-plate__desc">{service.shortSummary[language]}</p>
                  <Link to={`/services#${service.slug}`} className="service-plate__link">
                    <span>{services.learnMore[language]}</span>
                    <ArrowIcon size={15} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Mo.Co Construction */}
      <section className="section section--ivory">
        <div className="container why-us__grid">
          <Reveal className="why-us__visual-col">
            <SectionHeader
              index={whyUs.index}
              eyebrow={whyUs.eyebrow[language]}
              title={whyUs.title[language]}
              tone="light"
            />
            <figure className="why-us__plate">
              <img
                src="/images/engineering-precision.jpg"
                alt={
                  language === 'ar'
                    ? 'تفصيل هيكل خرساني مع خطوط تنسيق هندسي BIM'
                    : 'Reinforced concrete structural corner with subtle BIM coordination wireframe'
                }
                loading="lazy"
                width={1024}
                height={768}
                className="why-us__img"
              />
            </figure>
          </Reveal>

          <div className="why-us__list">
            {whyUs.pillars.map((pillar, idx) => (
              <Reveal key={pillar.code} delayMs={idx * 50}>
                <div className="value-row">
                  <div className="value-row__head">
                    <span className="value-row__code datum-label">{pillar.code}</span>
                    <CheckCircle2 size={18} className="value-row__icon" aria-hidden="true" />
                    <h3 className="value-row__title">{pillar.title[language]}</h3>
                  </div>
                  <p className="value-row__desc">{pillar.desc[language]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Selected Projects Portfolio (Replaceable Placeholder Architecture) */}
      <section className="section section--charcoal">
        <div className="container">
          <SectionHeader
            index={projects.index}
            eyebrow={projects.eyebrow[language]}
            title={projects.title[language]}
            subtitle={projects.subtitle[language]}
            tone="dark"
          />

          <div className="projects-grid">
            {projectsData.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 70}>
                <ProjectCard
                  image={project.image}
                  title={project.title[language]}
                  location={project.location[language]}
                  description={project.description[language]}
                  category={project.category[language]}
                  plateNumber={project.plateNumber}
                  isPlaceholder={project.isPlaceholder}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final Call to Action */}
      <section className="section section--dark arch-grid-bg">
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <div className="cta-band__copy">
                <p className="cta-band__eyebrow datum-label datum-label--localized">
                  {cta.eyebrow[language]}
                </p>
                <h2 className="cta-band__title">{cta.title[language]}</h2>
                <p className="cta-band__desc">{cta.desc[language]}</p>
              </div>
              <div className="cta-band__actions">
                <Button as="link" to="/contact" variant="primary" size="lg">
                  <span>{cta.primaryBtn[language]}</span>
                  <ArrowIcon size={18} aria-hidden="true" />
                </Button>
                <Button
                  as="anchor"
                  href={buildWhatsAppUrl(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary-dark"
                  size="lg"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{cta.whatsappBtn[language]}</span>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
