import type { CSSProperties } from 'react';

// Coordinates follow the square PDF sheet; text inside each region flows normally.
export const textPosition = (top: number, left = 45.354, width = 515.906): CSSProperties => ({
  top: `${top / 595.276 * 100}%`, left: `${left / 595.276 * 100}%`, width: `${width / 595.276 * 100}%`,
});
