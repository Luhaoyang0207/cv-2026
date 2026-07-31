import { cleanup, render, screen } from '@testing-library/react';
import { act } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ScrambleText } from './ScrambleText';

describe('ScrambleText', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('renders the first settled word without scheduling timers when motion is reduced', () => {
    render(<ScrambleText words={['PURPOSE', 'IMPACT', 'INTENT']} interval={4000} reducedMotion />);

    expect(screen.getByText('PURPOSE')).toBeVisible();
    expect(screen.getByRole('status')).toHaveAttribute('aria-live', 'polite');
    expect(vi.getTimerCount()).toBe(0);
  });

  it('announces the next settled word after the configured interval', () => {
    render(<ScrambleText words={['PURPOSE', 'IMPACT', 'INTENT']} interval={4000} reducedMotion={false} />);

    act(() => {
      vi.advanceTimersByTime(4000);
    });

    expect(screen.getByText('IMPACT')).toBeVisible();
    expect(screen.getByRole('status')).toHaveTextContent('IMPACT');
  });

  it('cancels rotation and scramble timers when unmounted', () => {
    const { unmount } = render(<ScrambleText words={['PURPOSE', 'IMPACT']} interval={4000} reducedMotion={false} />);

    expect(vi.getTimerCount()).toBeGreaterThan(0);

    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });
});
