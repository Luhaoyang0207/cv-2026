import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { projects as projectData } from './data/projects';
import App from './App';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('App', () => {
  it('renders the complete semantic portfolio and working localized assets', async () => {
    const user = userEvent.setup();

    render(<App />);

    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);

    const projects = document.querySelector('#projects');
    const experience = document.querySelector('#experience');
    const skills = document.querySelector('#skills');

    expect(projects).toBeInstanceOf(HTMLElement);
    expect(experience).toBeInstanceOf(HTMLElement);
    expect(skills).toBeInstanceOf(HTMLElement);
    expect(within(projects as HTMLElement).getAllByRole('article')).toHaveLength(projectData.length);
    expect(screen.getByRole('img', { name: 'Haoyang Lu, Fullstack-utvikler' })).toBeInTheDocument();

    const resumeLinks = screen.getAllByRole('link', { name: /^(CV|Last ned CV)$/ });
    expect(resumeLinks.length).toBeGreaterThan(0);
    resumeLinks.forEach((link) => expect(link).toHaveAttribute('href', expect.stringMatching(/\.pdf(?:$|[?#])/i)));

    await user.click(screen.getByRole('button', { name: /engelsk$/i }));

    expect(screen.getByRole('img', { name: 'Haoyang Lu, Fullstack Developer' })).toBeInTheDocument();
  });

  it('gives every interactive control an accessible name, including the drawer backdrop', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: 'Ta kontakt' })[0]);

    const controls = document.querySelectorAll('a[href], button, input, textarea, select');
    controls.forEach((control) => expect(control).toHaveAccessibleName());

    const backdrop = document.querySelector('.info-drawer-backdrop');
    expect(backdrop).toHaveRole('button');
    expect(backdrop).toHaveAccessibleName('Lukk meny: Hovednavigasjon');
  });

  it('updates document and Open Graph metadata when switching to English', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /engelsk$/i }));

    expect(document.documentElement).toHaveAttribute('lang', 'en');
    expect(document.title).toBe('Haoyang Lu - Fullstack Developer');
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'Fullstack Developer in Norway with experience in C#, .NET, Python, TypeScript, and integrations.',
    );
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute(
      'content',
      'Haoyang Lu - Fullstack Developer',
    );
    expect(document.querySelector('meta[property="og:description"]')).toHaveAttribute(
      'content',
      'Fullstack Developer in Norway with experience in C#, .NET, Python, TypeScript, and integrations.',
    );
  });

  it('localizes header accessible labels in Norwegian and English', async () => {
    const user = userEvent.setup();

    render(<App />);

    expect(screen.getByRole('link', { name: 'Haoyang hjem' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Hovednavigasjon' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Bytt språk til engelsk' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Bytt språk til engelsk' }));

    expect(screen.getByRole('heading', { name: 'Fullstack Developer' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Haoyang home' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Switch language to Norwegian' })).toBeInTheDocument();
  });

  it('provides the resume PDF as a link', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'CV' })).toHaveAttribute('href', expect.stringContaining('.pdf'));
  });

  it('restores focus to the acid contact CTA that opened the drawer', async () => {
    const user = userEvent.setup();
    render(<App />);
    const contactButton = screen.getAllByRole('button', { name: 'Ta kontakt' }).at(-1);

    if (!contactButton) throw new Error('Contact CTA was not rendered');

    await user.click(contactButton);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');

    expect(contactButton).toHaveFocus();
  });
});
