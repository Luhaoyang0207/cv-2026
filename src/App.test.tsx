import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('App', () => {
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
});
