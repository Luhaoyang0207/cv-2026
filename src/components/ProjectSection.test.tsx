import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { portfolioContent } from '../data/portfolio';
import type { PortfolioContent } from '../types/portfolio';
import { ProjectSection } from './ProjectSection';

afterEach(cleanup);

describe('ProjectSection', () => {
  it('renders upcoming work as exactly three non-interactive cards', () => {
    render(<ProjectSection content={portfolioContent.en.projects} />);

    expect(screen.getAllByText('COMING SOON')).toHaveLength(3);
    expect(screen.queryAllByRole('link', { name: /coming soon/i })).toHaveLength(0);
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('links a published project title to its external case study', () => {
    const content: PortfolioContent['projects'] = {
      ...portfolioContent.en.projects,
      items: [
        {
          ...portfolioContent.en.projects.items[0],
          id: 'case-study',
          number: '01',
          title: 'Case study',
          status: 'published',
          href: 'https://example.com/case-study',
        },
        ...portfolioContent.en.projects.items.slice(1),
      ],
    };

    render(<ProjectSection content={content} />);

    expect(screen.getByRole('link', { name: 'Case study' })).toHaveAttribute('href', 'https://example.com/case-study');
    expect(screen.getByRole('link', { name: 'Case study' })).toHaveAttribute('rel', 'noreferrer');
  });
});
