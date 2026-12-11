import { describe, it, expect } from 'vitest';
import {
  LICENSED_SCRIPTURE_TEXTS,
  getOptionalBiblicalText,
  hasLicensedScriptureTexts,
  resolveOptionalBiblicalText,
} from './optionalBiblicalTexts';
import { BT_FULL_TEXT_ENABLED } from '../lib/contentCompliance';

describe('optionalBiblicalTexts — wymienny moduł tekstów biblijnych', () => {
  it('domyślnie jest pusty i zwraca pusty ciąg znaków przy wyłączonej fladze BT_FULL_TEXT_ENABLED', () => {
    expect(BT_FULL_TEXT_ENABLED).toBe(false);
    expect(Object.keys(LICENSED_SCRIPTURE_TEXTS)).toHaveLength(0);
    expect(hasLicensedScriptureTexts()).toBe(false);
    expect(getOptionalBiblicalText('intro', 1)).toBe('');
    expect(getOptionalBiblicalText('intro', 1, 'Przykładowy fallback')).toBe('');
  });

  it('blokuje tekst nawet przy niepustym słowniku lub fallbacku, dopóki isEnabled === false', () => {
    const sampleMap = { 'gospel:1': '**Łk 1, 26**\n**26** Przykładowy tekst' };
    expect(resolveOptionalBiblicalText(false, sampleMap, 'gospel', 1, 'Fallback')).toBe('');
  });

  it('odczytuje tekst z wymiennego słownika po włączeniu flagi i zachowuje fallback dla brakujących kluczy', () => {
    const sampleMap = { 'gospel:1': '**Łk 1, 26**\n**26** Tekst z osobnego pliku' };
    expect(resolveOptionalBiblicalText(true, sampleMap, 'gospel', 1, 'Fallback')).toBe(
      '**Łk 1, 26**\n**26** Tekst z osobnego pliku'
    );
    expect(resolveOptionalBiblicalText(true, sampleMap, 'gospel', 2, 'Fallback stacji')).toBe(
      'Fallback stacji'
    );
    expect(resolveOptionalBiblicalText(true, sampleMap, 'gospel', 3)).toBe('');
  });
});
