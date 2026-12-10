import { describe, it, expect } from 'vitest';
import { getContrastRatio } from './contrast';
import { INTRO_JOURNEY_OPTION, JOURNEY_OPTION_GROUPS } from '../data/journeyOptions';
import { journeyLoaders } from '../data/journeys';

describe('Kontrast WCAG i spójność listy tras', () => {
  it('kolor tekstu drugorzędnego #6b6b52 spełnia WCAG AA (>= 4.5:1) na jasnych tłach', () => {
    expect(getContrastRatio('#6b6b52', '#f9f7f2')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#6b6b52', '#f2f0e9')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#6b6b52', '#fdfbf7')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#6b6b52', '#ffffff')).toBeGreaterThanOrEqual(4.5);
  });

  it('akcenty #a64d32 i #5a5a40 oraz stany przycisków spełniają WCAG AA (>= 4.5:1)', () => {
    expect(getContrastRatio('#a64d32', '#ffffff')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#a64d32', '#f2f0e9')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#ffffff', '#a64d32')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#5a5a40', '#e4e3d9')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#ffffff', '#5a5a40')).toBeGreaterThanOrEqual(4.5);
  });

  it('akcenty w ciemnym nagłówku spełniają WCAG AA (>= 4.5:1) na tle #2a2a1e', () => {
    expect(getContrastRatio('#e8a890', '#2a2a1e')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#dcdcd0', '#2a2a1e')).toBeGreaterThanOrEqual(4.5);
  });

  it('opcje selektora tras pokrywają się w 100% z zarejestrowanymi trasami', () => {
    const optionIds = [
      INTRO_JOURNEY_OPTION.id,
      ...JOURNEY_OPTION_GROUPS.flatMap((group) => group.options.map((opt) => opt.id)),
    ].sort();
    const loaderIds = Object.keys(journeyLoaders).sort();
    expect(optionIds).toEqual(loaderIds);
  });
});
