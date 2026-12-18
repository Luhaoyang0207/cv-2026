import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { portfolioContent } from '../data/portfolio';
import { Hero } from './Hero';

const resumeUrl = '/resume.pdf';

afterEach(cleanup);

describe('Hero', () => {
  it.each([
    [portfolioContent.no.hero, 'Prosjekter'],
    [portfolioContent.en.hero, 'Projects'],
  ])('uses the localized projects label for the CTA', (content, projectsLabel) => {
    render(<Hero content={content} resumeUrl={resumeUrl} reducedMotion />);

    expect(screen.getByRole('link', { name: projectsLabel })).toHaveAttribute('href', '#projects');
  });

  it('uses the localized name and role for both portrait states', () => {
    render(<Hero content={portfolioContent.no.hero} resumeUrl={resumeUrl} reducedMotion />);

    const portrait = screen.getByRole('img', { name: 'Haoyang Lu, Fullstack-utvikler' });
    fireEvent.error(portrait);

    expect(screen.getByRole('img', { name: 'Haoyang Lu, Fullstack-utvikler' })).toHaveTextContent('HL');
  });

  it('renders stable biography and visual layers when motion is reduced', () => {
    render(<Hero content={portfolioContent.en.hero} resumeUrl={resumeUrl} reducedMotion />);

    expect(screen.getByText(portfolioContent.en.hero.biography).querySelector('span')).toBeNull();
    expect(document.querySelector('.hero-marquee')).not.toHaveClass('hero-marquee-motion');
    expect(screen.getByRole('img')).not.toHaveClass('hero-portrait-motion');
  });

  it('keeps the portrait area hit-testable while isolating interactive hero content', () => {
    render(<Hero content={portfolioContent.en.hero} resumeUrl={resumeUrl} reducedMotion />);

    expect(document.querySelector('.hero-content-layer')).toHaveClass('pointer-events-none');
    expect(screen.getByRole('link', { name: 'Download CV' }).closest('.hero-content')).toHaveClass('pointer-events-auto');
    expect(document.querySelector('.hero-marquee')).toHaveClass('pointer-events-none');
  });
});
