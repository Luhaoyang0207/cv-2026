import { useEffect, useState } from 'react';

export interface ScrambleTextProps {
  words: string[];
  interval?: number;
  reducedMotion: boolean;
}

const scrambleCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function createScrambleFrame(word: string, progress: number) {
  return [...word]
    .map((character, index) => {
      if (character === ' ' || index < progress) return character;

      return scrambleCharacters[(index * 7 + progress * 11) % scrambleCharacters.length];
    })
    .join('');
}

export function ScrambleText({ words, interval = 4000, reducedMotion }: ScrambleTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const word = words.length > 0 ? words[wordIndex % words.length] : '';
  const [visualWord, setVisualWord] = useState(word);

  useEffect(() => {
    setWordIndex(0);
  }, [words]);

  useEffect(() => {
    if (reducedMotion || words.length < 2) return undefined;

    const rotationTimer = window.setInterval(() => {
      setWordIndex((currentIndex) => (currentIndex + 1) % words.length);
    }, Math.max(interval, 1));

    return () => window.clearInterval(rotationTimer);
  }, [interval, reducedMotion, words]);

  useEffect(() => {
    setVisualWord(word);

    if (reducedMotion || !word) return undefined;

    let progress = 0;
    let frameTimer: number | undefined;

    const updateFrame = () => {
      progress += 1;
      setVisualWord(createScrambleFrame(word, progress));

      if (progress < word.length) {
        frameTimer = window.setTimeout(updateFrame, 45);
      }
    };

    frameTimer = window.setTimeout(updateFrame, 45);

    return () => {
      if (frameTimer !== undefined) window.clearTimeout(frameTimer);
    };
  }, [reducedMotion, word]);

  return (
    <span role="status" aria-live="polite" aria-atomic="true" aria-label={word}>
      <span aria-hidden="true">{visualWord}</span>
    </span>
  );
}
