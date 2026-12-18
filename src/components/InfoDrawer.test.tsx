import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRef, useState } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { portfolioContent } from '../data/portfolio';
import { InfoDrawer } from './InfoDrawer';

afterEach(cleanup);

function DrawerHarness() {
  const [open, setOpen] = useState(true);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button ref={triggerRef} type="button" onClick={() => setOpen(true)}>Open drawer</button>
      <InfoDrawer
        open={open}
        onClose={() => setOpen(false)}
        content={portfolioContent.en}
        resumeUrl="/resume.pdf"
        triggerRef={triggerRef}
      />
    </>
  );
}

describe('InfoDrawer', () => {
  it('opens as a localized modal dialog and focuses its close button', () => {
    render(<DrawerHarness />);

    expect(screen.getByRole('dialog', { name: "Let's work together" })).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByRole('heading', { name: "Let's work together" })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveFocus();
  });

  it('closes on Escape and restores focus to its trigger', async () => {
    const user = userEvent.setup();
    render(<DrawerHarness />);

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open drawer' })).toHaveFocus();
  });

  it('keeps Tab focus inside the dialog', async () => {
    const user = userEvent.setup();
    render(<DrawerHarness />);

    await user.keyboard('{Shift>}{Tab}{/Shift}');

    expect(screen.getByRole('button', { name: 'Send enquiry' })).toHaveFocus();
  });
});
