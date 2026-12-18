import { cleanup, fireEvent, render, screen } from '@testing-library/react';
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

  it('lets visitors pause and resume the animated stack', () => {
    render(<Hero locale="en" content={portfolioContent.en.hero} resumeUrl={resumeUrl} reducedMotion={false} />);
    const diagram = screen.getByRole('button', { name: 'Pause animation' });
    expect(diagram).toHaveTextContent('01010101');
    fireEvent.click(diagram);
    expect(diagram).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(diagram);
    expect(diagram).toHaveAttribute('aria-pressed', 'false');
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
