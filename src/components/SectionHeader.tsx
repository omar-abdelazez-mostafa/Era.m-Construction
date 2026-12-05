import './SectionHeader.css';

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: 'dark' | 'light';
  align?: 'start' | 'center';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  tone = 'dark',
  align = 'start',
}: SectionHeaderProps) {
  return (
    <header className={`section-header section-header--${tone} section-header--${align}`}>
      <div className="section-header__meta">
        {index && (
          <span className="section-header__index datum-label" aria-hidden="true">
            {index}
          </span>
        )}
        <span className="section-header__rule" aria-hidden="true" />
        <span className="section-header__eyebrow datum-label datum-label--localized">
          {eyebrow}
        </span>
      </div>
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </header>
  );
}
