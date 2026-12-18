import { motion } from 'framer-motion';
import { type FormEvent, type RefObject, useEffect, useRef, useState } from 'react';
import type { PortfolioContent } from '../types/portfolio';
import { ContactValidationError, type ContactField, type ContactFormValues, buildMailtoUrl } from '../lib/contact';

export interface InfoDrawerProps {
  open: boolean;
  onClose(): void;
  content: PortfolioContent;
  resumeUrl: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  projectType: '',
  message: '',
};

const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function InfoDrawer({ open, onClose, content, resumeUrl, triggerRef }: InfoDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const fieldRefs = useRef<Partial<Record<ContactField, HTMLInputElement | HTMLTextAreaElement | null>>>({});
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open, triggerRef]);

  if (!open) return null;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusable = Array.from(drawerRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? []);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      window.location.href = buildMailtoUrl(values, content.contact.email);
    } catch (error) {
      if (!(error instanceof ContactValidationError)) throw error;

      setErrors({ [error.field]: content.contact.form.required });
      fieldRefs.current[error.field]?.focus();
    }
  };

  const updateField = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const navigation = [
    { label: content.navigation.projects, href: '#projects' },
    { label: content.navigation.experience, href: '#experience' },
    { label: content.navigation.skills, href: '#skills' },
    { label: content.navigation.resume, href: resumeUrl, download: true },
    { label: content.navigation.contact, href: '#contact' },
  ];

  return (
    <div className="info-drawer-layer">
      <button
        type="button"
        className="info-drawer-backdrop"
        aria-label={`${content.navigation.closeMenu}: ${content.navigation.primaryNavigation}`}
        onClick={onClose}
      />
      <motion.aside
        ref={drawerRef}
        className="info-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-drawer-title"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 32 }}
        onKeyDown={handleKeyDown}
      >
        <header className="info-drawer-header">
          <p>HAOYANG LU</p>
          <button ref={closeButtonRef} type="button" aria-label={content.navigation.closeMenu} onClick={onClose}>×</button>
        </header>
        <div className="info-drawer-content">
          <nav aria-label={content.navigation.primaryNavigation}>
            <ul className="info-drawer-nav">
              {navigation.map(({ label, href, download }) => (
                <li key={label}><a href={href} download={download} onClick={onClose}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <section className="info-drawer-contact" aria-labelledby="info-drawer-title">
            <p className="section-eyebrow">CONTACT</p>
            <h2 id="info-drawer-title">{content.contact.title}</h2>
            <p>{content.contact.intro}</p>
            <form noValidate onSubmit={handleSubmit}>
              <label>
                {content.contact.form.name}
                <input
                  ref={(element) => { fieldRefs.current.name = element; }}
                  value={values.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
              </label>
              {errors.name && <p id="contact-name-error" className="contact-error">{errors.name}</p>}
              <label>
                {content.contact.form.email}
                <input
                  ref={(element) => { fieldRefs.current.email = element; }}
                  type="email"
                  value={values.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
              </label>
              {errors.email && <p id="contact-email-error" className="contact-error">{errors.email}</p>}
              <label>
                {content.contact.form.projectType}
                <input
                  ref={(element) => { fieldRefs.current.projectType = element; }}
                  value={values.projectType}
                  onChange={(event) => updateField('projectType', event.target.value)}
                  aria-invalid={Boolean(errors.projectType)}
                  aria-describedby={errors.projectType ? 'contact-project-type-error' : undefined}
                />
              </label>
              {errors.projectType && <p id="contact-project-type-error" className="contact-error">{errors.projectType}</p>}
              <label>
                {content.contact.form.message}
                <textarea
                  ref={(element) => { fieldRefs.current.message = element; }}
                  value={values.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
              </label>
              {errors.message && <p id="contact-message-error" className="contact-error">{errors.message}</p>}
              <button type="submit">{content.contact.form.submit}</button>
            </form>
          </section>
        </div>
      </motion.aside>
    </div>
  );
}
