import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [fadingOut, setFadingOut] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 3000);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 3450);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Aurelia"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#CDE9FA] transition-opacity duration-500 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <img
        src="/assets/aistudio/aurelien_dumont-square-23121_512_401a1fea.gif"
        alt="Aurelia loading animation"
        className="w-48 h-48 sm:w-56 sm:h-56 object-contain"
      />
    </div>
  );
};
