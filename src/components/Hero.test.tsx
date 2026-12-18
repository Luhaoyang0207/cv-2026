import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { portfolioContent } from '../data/portfolio';
import { Hero } from './Hero';

const resumeUrl = '/resume.pdf';

afterEach(cleanup);

describe('Hero', () => {
  it.each([
    ['no', portfolioContent.no.hero, 'Prosjekter'],
    ['en', portfolioContent.en.hero, 'Projects'],
  ] as const)('uses the localized projects label for the CTA', (locale, content, projectsLabel) => {
    render(<Hero locale={locale} content={content} resumeUrl={resumeUrl} reducedMotion />);

    expect(screen.getByRole('link', { name: projectsLabel })).toHaveAttribute('href', '#projects');
  });

  it('keeps the diagram static for reduced motion', () => {
    render(<Hero locale="en" content={portfolioContent.en.hero} resumeUrl={resumeUrl} reducedMotion />);
    expect(screen.getAllByRole('img').map(icon => icon.getAttribute('aria-label')))
      .toEqual(['Claude', 'Gemini', 'ChatGPT']);
    expect(screen.getByText('03 / WEB + APP')).toBeInTheDocument();
    expect(document.querySelector('.animated-diagram')).toBeNull();
    expect(screen.getByText(portfolioContent.en.hero.biography)).toBeVisible();
  });
});
