import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { projectsData } from '../data/projectsData';
import { servicesData } from '../data/servicesData';
import { translations } from '../data/translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Button } from '../components/Button';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { ServiceSchematic } from '../components/ServiceSchematic';
import './ServicesPage.css';

export function ServicesPage() {
  const { language } = useLanguage();
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  useDocumentMeta({
    title: translations.seo.services.title[language],
    description: translations.seo.services.description[language],
  });

  const { servicesPage } = translations;

  return (
    <>
      {/* Page Header */}
      <section className="page-hero section--dark arch-grid-bg">
        <div className="container">
          <div className="page-hero__inner">
            <div className="page-hero__meta">
              <span className="page-hero__rule" aria-hidden="true" />
              <p className="page-hero__eyebrow datum-label datum-label--localized">
                {servicesPage.eyebrow[language]}
              </p>
            </div>
            <h1 className="page-hero__title">{servicesPage.title[language]}</h1>
            <p className="page-hero__lead">{servicesPage.lead[language]}</p>

            {/* Quick Discipline Navigation Bar */}
            <nav aria-label={servicesPage.quickJumpLabel[language]} className="services-jump">
              <span className="services-jump__label">{servicesPage.quickJumpLabel[language]}</span>
              <div className="services-jump__links">
                {servicesData.map((srv) => (
                  <a key={srv.id} href={`#${srv.slug}`} className="services-jump__link">
                    <span className="datum-label">{srv.code}</span>
                    <span>{srv.title[language]}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </section>

      {/* Five Alternating Engineering Service Disciplines */}
      {servicesData.map((service, index) => {
        const isLight = index % 2 === 0;
        const sectionTone = isLight ? 'section--ivory' : 'section--dark';

        return (
          <section
            key={service.id}
            id={service.slug}
            className={`section ${sectionTone} service-detail-section`}
          >
            <div
              className={`container service-detail ${
                index % 2 === 1 ? 'service-detail--reversed' : ''
              }`}
            >
              <Reveal className="service-detail__body">
                <div className="service-detail__meta">
                  <span className="service-detail__code datum-label">{service.code}</span>
                  <span className="service-detail__rule" aria-hidden="true" />
                </div>

                <h2 className="service-detail__title">{service.title[language]}</h2>
                <p className="service-detail__desc">{service.description[language]}</p>

                <div className="service-detail__deliverables">
                  <h3 className="service-detail__subhead">
                    {servicesPage.deliverablesLabel[language]}
                  </h3>
                  <ul className="service-detail__list">
                    {service.deliverables[language].map((item, i) => (
                      <li key={i} className="service-detail__item">
                        <Check size={16} className="service-detail__check" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-detail__benefit">
                  <p className="service-detail__benefit-label">
                    {servicesPage.benefitLabel[language]}
                  </p>
                  <p className="service-detail__benefit-text">
                    {service.clientBenefit[language]}
                  </p>
                </div>

                <div className="service-detail__cta">
                  <Button
                    as="link"
                    to={`/contact?service=${service.id}`}
                    variant={isLight ? 'primary' : 'primary'}
                    size="md"
                  >
                    <span>{servicesPage.requestServiceCta[language]}</span>
                    <ArrowIcon size={16} aria-hidden="true" />
                  </Button>
                </div>
              </Reveal>

              <Reveal delayMs={80} className="service-detail__visual">
                <ServiceSchematic slug={service.slug} tone={isLight ? 'light' : 'dark'} />
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* Company Projects Portfolio */}
      <section className="section section--charcoal">
        <div className="container">
          <SectionHeader
            index="06"
            eyebrow={translations.home.projects.eyebrow[language]}
            title={translations.home.projects.title[language]}
            subtitle={translations.home.projects.subtitle[language]}
            tone="dark"
          />

          <div className="projects-grid">
            {projectsData.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 60}>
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
    </>
  );
}
