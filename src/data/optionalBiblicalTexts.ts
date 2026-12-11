import { BT_FULL_TEXT_ENABLED } from '../lib/contentCompliance';

/**
 * Klucz identyfikujący pojedynczą stację w formacie "<journeyId>:<eventId>",
 * np. "intro:1", "abraham:4", "gospel:1".
 */
export type ScriptureTextKey = `${string}:${number}`;

/**
 * Słownik pełnych tekstów biblijnych powiązanych ze stacjami atlasu.
 * Wartości obsługują ten sam podzbiór Markdown co komponent Sidebar
 * (np. `**Rozdział, wersety**\n**1** Treść wersetu...`).
 */
export type LicensedScriptureMap = Record<string, string>;

/**
 * Wymienny moduł opcjonalnych tekstów biblijnych.
 *
 * Domyślnie słownik pozostaje pusty (`{}`), ponieważ aplikacja działa w modelu
 * odniesień biblijnych (`bibleRef`) oraz autorskich streszczeń bez wklejonego
 * tekstu Biblii Tysiąclecia (wyd. V, Pallottinum).
 *
 * Aby w przyszłości podłączyć licencjonowany przekład Pisma Świętego bez
 * modyfikacji 23 plików tras w `src/data/journeys/`:
 * 1. Zastąp ten plik własną mapą tekstów indeksowaną kluczami `"<journeyId>:<eventId>"`.
 * 2. Ustaw `BT_FULL_TEXT_ENABLED = true` (oraz odpowiedni status licencji)
 *    w pliku `src/lib/contentCompliance.ts`.
 * 3. Zweryfikuj build i testy (`npm run lint && npm test && npm run build`).
 */
export const LICENSED_SCRIPTURE_TEXTS: LicensedScriptureMap = {};

/**
 * Czysta funkcja rozwiązująca opcjonalny tekst biblijny dla zadanej stacji.
 * Gdy `isEnabled === false`, zawsze zwraca pusty ciąg znaków, nawet jeśli
 * słownik lub pole stacji zawiera dane.
 */
export function resolveOptionalBiblicalText(
  isEnabled: boolean,
  textsMap: LicensedScriptureMap,
  journeyId: string,
  eventId: number,
  inlineFallback = ''
): string {
  if (!isEnabled) return '';
  const key = `${journeyId}:${eventId}`;
  const mappedText = textsMap[key];
  if (typeof mappedText === 'string' && mappedText.trim().length > 0) {
    return mappedText;
  }
  return typeof inlineFallback === 'string' ? inlineFallback : '';
}

/**
 * Zwraca opcjonalny tekst biblijny dla aktywnej stacji z wymiennego modułu
 * `LICENSED_SCRIPTURE_TEXTS` (lub awaryjnie z pola stacji), wyłącznie gdy
 * flaga zgodności `BT_FULL_TEXT_ENABLED` jest włączona.
 */
export function getOptionalBiblicalText(
  journeyId: string,
  eventId: number,
  inlineFallback = ''
): string {
  return resolveOptionalBiblicalText(
    BT_FULL_TEXT_ENABLED,
    LICENSED_SCRIPTURE_TEXTS,
    journeyId,
    eventId,
    inlineFallback
  );
}

/**
 * Informuje, czy w bieżącej konfiguracji podłączono jakiekolwiek licencjonowane teksty.
 */
export function hasLicensedScriptureTexts(): boolean {
  return (
    BT_FULL_TEXT_ENABLED &&
    Object.values(LICENSED_SCRIPTURE_TEXTS).some(
      (value) => typeof value === 'string' && value.trim().length > 0
    )
  );
}
