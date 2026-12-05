import { MapPin } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../data/translations';
import './ProjectCard.css';

export interface ProjectCardProps {
  image: string;
  title: string;
  location: string;
  description: string;
  category: string;
  plateNumber: string;
  isPlaceholder?: boolean;
}

export function ProjectCard({
  image,
  title,
  location,
  description,
  category,
  plateNumber,
  isPlaceholder = false,
}: ProjectCardProps) {
  const { language } = useLanguage();

  return (
    <article className={`project-card ${isPlaceholder ? 'project-card--placeholder' : ''}`}>
      <div className="project-card__media">
        <img
          src={image}
          alt={title}
          loading="lazy"
          width={800}
          height={600}
          className="project-card__img"
        />
        <div className="project-card__top-bar">
          <span className="project-card__plate datum-label">PLATE {plateNumber}</span>
          <span className="project-card__category">{category}</span>
        </div>
        {isPlaceholder && (
          <div className="project-card__placeholder-tag">
            <span>{translations.home.projects.placeholderBadge[language]}</span>
          </div>
        )}
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__location">
          <MapPin size={14} aria-hidden="true" />
          <span>{location}</span>
        </p>
        <p className="project-card__desc">{description}</p>
      </div>
    </article>
  );
}
