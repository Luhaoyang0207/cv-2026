import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it } from 'vitest';
import { portfolioContent } from '../data/portfolio';
import { projects } from '../data/projects';
import App from '../App';
import { ProjectReport, ProjectSection } from './ProjectSection';

afterEach(() => {
  cleanup();
  history.replaceState(null, '', location.pathname);
  localStorage.clear();
});

it('opens a report, switches language and returns to the list', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('link', { name: /Spark Bot/ }));
  expect(await screen.findByText('Fra forespørsel til samtale')).toBeVisible();
  expect(location.hash).toBe('#projects/spark-bot');
  await user.click(screen.getByRole('button', { name: /engelsk/ }));
  expect(screen.getByText('From request to conversation')).toBeVisible();
  await user.click(screen.getAllByText('← Projects')[0]);
  expect(await screen.findByRole('link', { name: /AVD Rental/ })).toBeVisible();
});

it('loads a report directly from its URL', () => {
  history.replaceState(null, '', '#projects/avd-rental');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('AVD Rental');
  expect(screen.getByText('Leietid og betaling')).toBeVisible();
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
  render(<ProjectReport locale="en" content={portfolioContent.en.projects} project={items[0]} />);
  expect(document.querySelector('time')).toHaveAttribute('datetime', '2026-02-01');
  expect(screen.getByRole('link', { name: /View project/ })).toHaveAttribute('href', 'https://example.com');
});
