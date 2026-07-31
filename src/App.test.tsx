import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('App', () => {
  it('switches the displayed role between Norwegian and English', async () => {
    const user = userEvent.setup();

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Fullstack-utvikler' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Switch language to English' }));

    expect(screen.getByRole('heading', { name: 'Fullstack Developer' })).toBeInTheDocument();
  });

  it('provides the resume PDF as a link', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'CV' })).toHaveAttribute('href', expect.stringContaining('.pdf'));
  });
});
