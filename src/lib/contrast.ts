export function getRelativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const parts = clean.match(/.{2}/g);
  if (!parts || parts.length !== 3) {
    throw new Error(`Nieprawidłowy kolor hex: ${hex}`);
  }
  const [r, g, b] = parts
    .map((p) => parseInt(p, 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = getRelativeLuminance(foregroundHex);
  const l2 = getRelativeLuminance(backgroundHex);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
