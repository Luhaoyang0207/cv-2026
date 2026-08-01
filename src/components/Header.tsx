import type { RefObject } from 'react';
import type { Locale, PortfolioContent } from '../types/portfolio';

export interface HeaderProps {
  content: PortfolioContent;
  locale: Locale;
  onToggleLocale: () => void;
  resumeUrl: string;
  onOpenDrawer: () => void;
  contactTriggerRef?: RefObject<HTMLButtonElement | null>;
}

export function Header({ content, locale, onToggleLocale, resumeUrl, onOpenDrawer, contactTriggerRef }: HeaderProps) {
  return (
    <header className="site-header sticky top-0 z-30 border-b border-white/10 bg-space/90 px-6 py-4 backdrop-blur">
      <div className="site-header-inner mx-auto flex max-w-7xl items-center justify-between gap-4">
        <a className="site-brand flex items-center gap-2 font-display text-2xl tracking-wide" href="#top" aria-label={content.navigation.home}>
          HAOYANG
          <span aria-hidden="true" className="header-logo-mark inline-block size-3 animate-spin rounded-full bg-acid" />
        </a>

        <nav aria-label={content.navigation.primaryNavigation} className="hidden items-center gap-5 md:flex">
          <a href="#projects">{content.navigation.projects}</a>
          <a href="#experience">{content.navigation.experience}</a>
          <a href="#skills">{content.navigation.skills}</a>
        </nav>

        <div className="site-header-actions flex items-center gap-3">
          <button type="button" aria-label={content.navigation.switchLanguage} onClick={onToggleLocale}>
            <span className={locale === 'no' ? 'text-acid' : undefined}>NO</span> /{' '}
            <span className={locale === 'en' ? 'text-acid' : undefined}>EN</span>
          </button>
          <a href={resumeUrl}>{content.navigation.resume}</a>
          <button ref={contactTriggerRef} type="button" onClick={onOpenDrawer}>{content.navigation.contact}</button>
        </div>
      </div>
    </header>
  );
}
