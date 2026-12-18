import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { useLanguage } from './useLanguage';

function Harness() {
  const { locale, toggleLocale } = useLanguage();

  return <button onClick={toggleLocale}>{locale}</button>;
}

function getDescriptionMeta() {
  return document.querySelector('meta[name="description"]');
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.lang = '';
  document.title = '';
  getDescriptionMeta()?.setAttribute('content', '');
});

describe('useLanguage', () => {
  it('defaults to Norwegian and persists English', async () => {
    const user = userEvent.setup();

    render(<Harness />);

    expect(screen.getByRole('button')).toHaveTextContent('no');

    await user.click(screen.getByRole('button'));

    expect(screen.getByRole('button')).toHaveTextContent('en');
    expect(localStorage.getItem('haoyang-locale')).toBe('en');
  });

  it('falls back to Norwegian when storage contains an invalid locale', () => {
    localStorage.setItem('haoyang-locale', 'fr');

    render(<Harness />);

    expect(screen.getByRole('button')).toHaveTextContent('no');
    expect(document.documentElement.lang).toBe('no');
    expect(document.title).toBe('Haoyang Lu - Fullstack-utvikler');
  });

  it('updates document metadata after toggling to English', async () => {
    const user = userEvent.setup();

    render(<Harness />);

    await user.click(screen.getByRole('button'));

    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Haoyang Lu - Fullstack Developer');
    expect(getDescriptionMeta()).toHaveAttribute(
      'content',
      'Fullstack Developer in Norway with experience in C#, .NET, Python, TypeScript, and integrations.',
    );
  });

  it('restores the persisted English locale after remounting', async () => {
    const user = userEvent.setup();
    const firstRender = render(<Harness />);

    await user.click(screen.getByRole('button'));
    firstRender.unmount();
    render(<Harness />);

    expect(screen.getByRole('button')).toHaveTextContent('en');
  });
});
