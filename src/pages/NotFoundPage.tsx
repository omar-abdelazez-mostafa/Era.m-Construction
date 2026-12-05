import { useLanguage } from '../hooks/useLanguage';
import { Button } from '../components/Button';

export function NotFoundPage() {
  const { language } = useLanguage();

  return (
    <section className="section section--dark arch-grid-bg">
      <div className="container" style={{ maxWidth: '42rem', paddingBlock: '3rem' }}>
        <p className="datum-label text-gold-dark" style={{ marginBottom: '0.75rem' }}>
          404
        </p>
        <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1rem' }}>
          {language === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
        </h1>
        <p style={{ color: 'var(--text-on-dark-muted)', marginBottom: '2rem' }}>
          {language === 'ar'
            ? 'عذراً، المسار الذي تحاول الوصول إليه غير متاح. يمكنك العودة إلى الصفحة الرئيسية.'
            : 'The requested page could not be found. Return to the homepage to continue.'}
        </p>
        <Button as="link" to="/" variant="primary" size="lg">
          {language === 'ar' ? 'العودة إلى الرئيسية' : 'Return Home'}
        </Button>
      </div>
    </section>
  );
}
