import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it } from 'vitest';
import { portfolioContent } from '../data/portfolio';
import { projects } from '../data/projects';
import { ProjectSection } from './ProjectSection';

afterEach(cleanup);

it('keeps the expanded log open across language changes', async () => {
  const user = userEvent.setup();
  const { rerender } = render(<ProjectSection locale="no" content={portfolioContent.no.projects} />);
  await user.click(screen.getByText('Spark Bot'));
  expect(screen.getByText(/talerom/)).toBeVisible();
  await user.click(screen.getByText('AVD Rental'));
  expect(screen.getByText(/depositum/)).toBeVisible();
  await user.click(screen.getByText('Denne nettsiden'));
  expect(screen.getByText('Prosjektlogg')).toBeVisible();
  rerender(<ProjectSection locale="en" content={portfolioContent.en.projects} />);
  expect(screen.getByText(/voice channel/)).toBeVisible();
  expect(screen.getByText(/active rentals/)).toBeVisible();
  expect(screen.getByText('Project log')).toBeVisible();
  await user.click(screen.getByText('This website'));
  expect(screen.getByText('Project log')).not.toBeVisible();
});

it('supports more than three projects, optional links and newest-first updates', () => {
  const items = Array.from({ length: 4 }, (_, i) => ({
    ...projects[0], id: String(i), href: 'https://example.com', updates: [
      { date: '2026-01-01', text: { no: 'A', en: 'A' } },
      { date: '2026-02-01', text: { no: 'B', en: 'B' } },
    ],
  }));
  render(<ProjectSection locale="en" content={portfolioContent.en.projects} items={items} />);
  expect(screen.getAllByRole('article')).toHaveLength(4);
  expect(document.querySelector('time')).toHaveAttribute('datetime', '2026-02-01');
  expect(document.querySelector('a')).toHaveAttribute('href', 'https://example.com');
});
