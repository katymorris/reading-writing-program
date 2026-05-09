import { useState, useEffect } from 'react';

const SIZES = [
  { label: 'S', zoom: 0.85 },
  { label: 'M', zoom: 1.0 },
  { label: 'L', zoom: 1.15 },
  { label: 'XL', zoom: 1.3 },
];

export default function DisplaySettings() {
  const [dark, setDark] = useState(() => localStorage.getItem('rp-dark') === 'true');
  const [sizeIndex, setSizeIndex] = useState(() => {
    const saved = parseInt(localStorage.getItem('rp-font-size-index'));
    return isNaN(saved) ? 1 : Math.min(saved, SIZES.length - 1);
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('rp-dark', dark);
  }, [dark]);

  useEffect(() => {
    document.documentElement.style.setProperty('--content-zoom', SIZES[sizeIndex].zoom);
    localStorage.setItem('rp-font-size-index', sizeIndex);
  }, [sizeIndex]);

  function cycleSize() {
    setSizeIndex(prev => (prev + 1) % SIZES.length);
  }

  return (
    <div className="display-settings">
      <button
        className="btn-header display-btn"
        onClick={cycleSize}
        title={`Text size: ${SIZES[sizeIndex].label}`}
      >
        A<span className="size-label">{SIZES[sizeIndex].label}</span>
      </button>
      <button
        className="btn-header display-btn"
        onClick={() => setDark(d => !d)}
        title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {dark ? '\u2600' : '\u263E'}
      </button>
    </div>
  );
}
