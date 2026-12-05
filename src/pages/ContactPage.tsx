import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { servicesData } from '../data/servicesData';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { translations } from '../data/translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Button } from '../components/Button';
import { LinkedInIcon } from '../components/LinkedInIcon';
import './ContactPage.css';

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'unconfigured' | 'error';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const { language } = useLanguage();
  const [searchParams] = useSearchParams();

  useDocumentMeta({
    title: translations.seo.contact.title[language],
    description: translations.seo.contact.description[language],
  });

  const preselectedService = searchParams.get('service') || '';
  const initialService = servicesData.some((s) => s.id === preselectedService)
    ? preselectedService
    : '';

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    service: initialService,
    location: '',
    details: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const { contactPage } = translations;
  const f = contactPage.form;

  const validateField = (name: keyof FormValues, value: string): string | undefined => {
    const trimmed = value.trim();
    switch (name) {
      case 'fullName':
        if (trimmed.length < 2) return f.validation.nameRequired[language];
        return undefined;
      case 'phone': {
        const digits = trimmed.replace(/\D/g, '');
        if (digits.length < 8) return f.validation.phoneRequired[language];
        return undefined;
      }
      case 'email':
        if (!trimmed) return f.validation.emailRequired[language];
        if (!EMAIL_REGEX.test(trimmed)) return f.validation.emailInvalid[language];
        return undefined;
      case 'service':
        if (!trimmed) return f.validation.serviceRequired[language];
        return undefined;
      case 'location':
        if (trimmed.length < 2) return f.validation.locationRequired[language];
        return undefined;
      case 'details':
        if (trimmed.length < 10) return f.validation.detailsRequired[language];
        return undefined;
      default:
        return undefined;
    }
  };

  const validateAll = (): FormErrors => {
    const nextErrors: FormErrors = {};
    (Object.keys(values) as (keyof FormValues)[]).forEach((key) => {
      const err = validateField(key, values[key]);
      if (err) nextErrors[key] = err;
    });
    return nextErrors;
  };

  const handleChange = (name: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) {
      const nextErr = validateField(name, val);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (name: keyof FormValues) => {
    const err = validateField(name, values[name]);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const getSelectedServiceTitle = () => {
    const found = servicesData.find((s) => s.id === values.service);
    return found ? found.title[language] : values.service;
  };

  const buildFormattedInquiryText = () => {
    const srvLabel = getSelectedServiceTitle();
    if (language === 'ar') {
      return [
        `طلب استشارة هندسية — Mo.Co Construction`,
        `الاسم: ${values.fullName.trim()}`,
        `الهاتف: ${values.phone.trim()}`,
        `البريد الإلكتروني: ${values.email.trim()}`,
        `الخدمة المطلوبة: ${srvLabel}`,
        `موقع المشروع: ${values.location.trim()}`,
        `التفاصيل: ${values.details.trim()}`,
      ].join('\n');
    }
    return [
      `Engineering Consultation Request — Mo.Co Construction`,
      `Name: ${values.fullName.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${values.email.trim()}`,
      `Service: ${srvLabel}`,
      `Project Location: ${values.location.trim()}`,
      `Details: ${values.details.trim()}`,
    ].join('\n');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      language === 'ar'
        ? `طلب استشارة هندسية: ${getSelectedServiceTitle()} — ${values.fullName.trim()}`
        : `Engineering Inquiry: ${getSelectedServiceTitle()} — ${values.fullName.trim()}`
    );
    const body = encodeURIComponent(buildFormattedInquiryText());
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const validationErrors = validateAll();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalid = Object.keys(validationErrors)[0] as keyof FormValues;
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }

    setErrors({});

    if (!siteConfig.contactFormEndpoint) {
      // Honest handling: do NOT fake email transmission when backend is unconfigured
      setStatus('unconfigured');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(siteConfig.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          service: getSelectedServiceTitle(),
          location: values.location.trim(),
          details: values.details.trim(),
          language,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const resetForm = () => {
    setValues({
      fullName: '',
      phone: '',
      email: '',
      service: '',
      location: '',
      details: '',
    });
    setErrors({});
    setStatus('idle');
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero section--dark arch-grid-bg">
        <div className="container">
          <div className="page-hero__inner">
            <div className="page-hero__meta">
              <span className="page-hero__rule" aria-hidden="true" />
              <p className="page-hero__eyebrow datum-label datum-label--localized">
                {contactPage.eyebrow[language]}
              </p>
            </div>
            <h1 className="page-hero__title">{contactPage.title[language]}</h1>
            <p className="page-hero__lead">{contactPage.lead[language]}</p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="section section--ivory">
        <div className="container contact-grid">
          {/* Column 1: Direct Contact Channels (Text-Only Location per Client Spec) */}
          <aside className="contact-channels">
            <h2 className="contact-channels__title">{contactPage.channelsTitle[language]}</h2>

            <div className="channel-list">
              <div className="channel-card">
                <div className="channel-card__info">
                  <span className="channel-card__label">
                    <Phone size={16} aria-hidden="true" />
                    <span>{contactPage.channels.phone[language]}</span>
                  </span>
                  <span className="channel-card__value" dir="ltr">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </div>
                <Button
                  as="anchor"
                  href={siteConfig.contact.phoneHref}
                  variant="secondary-light"
                  size="sm"
                >
                  {contactPage.channels.callNow[language]}
                </Button>
              </div>

              <div className="channel-card">
                <div className="channel-card__info">
                  <span className="channel-card__label">
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>{contactPage.channels.whatsapp[language]}</span>
                  </span>
                  <span className="channel-card__value" dir="ltr">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </div>
                <Button
                  as="anchor"
                  href={buildWhatsAppUrl(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  {contactPage.channels.chatWhatsapp[language]}
                </Button>
              </div>

              <div className="channel-card">
                <div className="channel-card__info">
                  <span className="channel-card__label">
                    <Mail size={16} aria-hidden="true" />
                    <span>{contactPage.channels.email[language]}</span>
                  </span>
                  <span className="channel-card__value" dir="ltr">
                    {siteConfig.contact.email}
                  </span>
                </div>
                <Button
                  as="anchor"
                  href={siteConfig.contact.emailHref}
                  variant="secondary-light"
                  size="sm"
                >
                  {contactPage.channels.sendEmail[language]}
                </Button>
              </div>

              <div className="channel-card">
                <div className="channel-card__info">
                  <span className="channel-card__label">
                    <MapPin size={16} aria-hidden="true" />
                    <span>{contactPage.channels.location[language]}</span>
                  </span>
                  <span className="channel-card__value">
                    {siteConfig.contact.location[language]}
                  </span>
                </div>
              </div>

              <div className="channel-card">
                <div className="channel-card__info">
                  <span className="channel-card__label">
                    <LinkedInIcon size={16} />
                    <span>{contactPage.channels.linkedin[language]}</span>
                  </span>
                  <span className="channel-card__value" dir="ltr">
                    /in/mohammadelbadry
                  </span>
                </div>
                <Button
                  as="anchor"
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary-light"
                  size="sm"
                >
                  {contactPage.channels.viewProfile[language]}
                </Button>
              </div>
            </div>
          </aside>

          {/* Column 2: Validated Consultation Form */}
          <div className="contact-form-panel">
            <div className="contact-form-panel__head">
              <h2 className="contact-form-panel__title">{f.title[language]}</h2>
              <p className="contact-form-panel__subtitle">{f.subtitle[language]}</p>
              <p className="contact-form-panel__note">{f.requiredNote[language]}</p>
            </div>

            {status === 'sent' && (
              <div className="form-status form-status--success" role="status">
                <CheckCircle2 size={20} aria-hidden="true" />
                <div className="form-status__body">
                  <h3>{f.status.sentSuccessTitle[language]}</h3>
                  <p>{f.status.sentSuccessBody[language]}</p>
                  <div className="form-status__actions">
                    <Button type="button" variant="secondary-light" size="sm" onClick={resetForm}>
                      {f.status.newRequest[language]}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {(status === 'unconfigured' || status === 'error') && (
              <div
                className={`form-status ${
                  status === 'error' ? 'form-status--error' : 'form-status--info'
                }`}
                role="status"
              >
                <AlertCircle size={20} aria-hidden="true" />
                <div className="form-status__body">
                  <h3>
                    {status === 'error'
                      ? f.status.sendErrorTitle[language]
                      : f.status.unconfiguredTitle[language]}
                  </h3>
                  <p>
                    {status === 'error'
                      ? f.status.sendErrorBody[language]
                      : f.status.unconfiguredBody[language]}
                  </p>
                  <div className="form-status__actions">
                    <Button
                      as="anchor"
                      href={buildWhatsAppUrl(language, buildFormattedInquiryText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                    >
                      <MessageCircle size={17} aria-hidden="true" />
                      <span>{f.status.sendViaWhatsapp[language]}</span>
                    </Button>
                    <Button as="anchor" href={buildMailtoHref()} variant="secondary-light" size="md">
                      <Mail size={17} aria-hidden="true" />
                      <span>{f.status.sendViaEmail[language]}</span>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost-light"
                      size="sm"
                      onClick={() => setStatus('idle')}
                    >
                      {f.resetBtn[language]}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {status !== 'sent' && (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__row">
                  <div className="form-field">
                    <label htmlFor="field-fullName" className="form-field__label">
                      {f.fields.fullName[language]}
                    </label>
                    <input
                      id="field-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      onBlur={() => handleBlur('fullName')}
                      placeholder={f.fields.fullNamePlaceholder[language]}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      className={`form-field__input ${errors.fullName ? 'is-invalid' : ''}`}
                    />
                    {errors.fullName && (
                      <span id="error-fullName" className="form-field__error" role="alert">
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="field-phone" className="form-field__label">
                      {f.fields.phone[language]}
                    </label>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      placeholder={f.fields.phonePlaceholder[language]}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`form-field__input ${errors.phone ? 'is-invalid' : ''}`}
                    />
                    {errors.phone && (
                      <span id="error-phone" className="form-field__error" role="alert">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="form-field">
                    <label htmlFor="field-email" className="form-field__label">
                      {f.fields.email[language]}
                    </label>
                    <input
                      id="field-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      placeholder={f.fields.emailPlaceholder[language]}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`form-field__input ${errors.email ? 'is-invalid' : ''}`}
                    />
                    {errors.email && (
                      <span id="error-email" className="form-field__error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="field-service" className="form-field__label">
                      {f.fields.service[language]}
                    </label>
                    <select
                      id="field-service"
                      name="service"
                      required
                      value={values.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      onBlur={() => handleBlur('service')}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`form-field__input ${errors.service ? 'is-invalid' : ''}`}
                    >
                      <option value="">{f.fields.servicePlaceholder[language]}</option>
                      {servicesData.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.code} — {srv.title[language]}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <span id="error-service" className="form-field__error" role="alert">
                        {errors.service}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="field-location" className="form-field__label">
                    {f.fields.location[language]}
                  </label>
                  <input
                    id="field-location"
                    name="location"
                    type="text"
                    required
                    value={values.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    onBlur={() => handleBlur('location')}
                    placeholder={f.fields.locationPlaceholder[language]}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'error-location' : undefined}
                    className={`form-field__input ${errors.location ? 'is-invalid' : ''}`}
                  />
                  {errors.location && (
                    <span id="error-location" className="form-field__error" role="alert">
                      {errors.location}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="field-details" className="form-field__label">
                    {f.fields.details[language]}
                  </label>
                  <textarea
                    id="field-details"
                    name="details"
                    rows={5}
                    required
                    value={values.details}
                    onChange={(e) => handleChange('details', e.target.value)}
                    onBlur={() => handleBlur('details')}
                    placeholder={f.fields.detailsPlaceholder[language]}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'error-details' : undefined}
                    className={`form-field__input form-field__textarea ${
                      errors.details ? 'is-invalid' : ''
                    }`}
                  />
                  {errors.details && (
                    <span id="error-details" className="form-field__error" role="alert">
                      {errors.details}
                    </span>
                  )}
                </div>

                <div className="contact-form__submit">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'submitting'}
                    fullWidth
                  >
                    <Send size={17} aria-hidden="true" />
                    <span>
                      {status === 'submitting' ? f.submitLoading[language] : f.submitIdle[language]}
                    </span>
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
