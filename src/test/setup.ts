import '@testing-library/jest-dom/vitest';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string): MediaQueryList => {
    const listeners = new Set<NonNullable<MediaQueryList['onchange']> | EventListenerOrEventListenerObject>();

    const mediaQueryList: MediaQueryList = {
      matches: false,
      media: query,
      onchange: null,
      addListener: (listener: MediaQueryList['onchange']) => {
        if (listener) listeners.add(listener);
      },
      removeListener: (listener: MediaQueryList['onchange']) => {
        if (listener) listeners.delete(listener);
      },
      addEventListener: (type: string, listener: EventListenerOrEventListenerObject | null) => {
        if (type === 'change' && listener) listeners.add(listener);
      },
      removeEventListener: (type: string, listener: EventListenerOrEventListenerObject | null) => {
        if (type === 'change' && listener) listeners.delete(listener);
      },
      dispatchEvent: (event) => {
        const mediaEvent = event as MediaQueryListEvent;
        mediaQueryList.onchange?.call(mediaQueryList, mediaEvent);
        listeners.forEach((listener) => {
          if (typeof listener === 'function') {
            listener.call(mediaQueryList, mediaEvent);
          } else {
            listener.handleEvent(event);
          }
        });
        return true;
      },
    };

    return mediaQueryList;
  },
});
