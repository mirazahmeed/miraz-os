import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export const CRTEffect: React.FC = () => {
  const { crtEnabled } = useTheme();

  if (!crtEnabled) return null;

  return (
    <div
      className="crt-overlay crt-flicker pointer-events-none"
      aria-hidden="true"
    />
  );
};
