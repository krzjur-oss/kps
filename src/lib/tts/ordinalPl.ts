export type OrdinalForm = 'm' | 'gen';

const UNITS_M = [
  '',
  'pierwszy',
  'drugi',
  'trzeci',
  'czwarty',
  'piąty',
  'szósty',
  'siódmy',
  'ósmy',
  'dziewiąty',
];

const UNITS_GEN = [
  '',
  'pierwszego',
  'drugiego',
  'trzeciego',
  'czwartego',
  'piątego',
  'szóstego',
  'siódmego',
  'ósmego',
  'dziewiątego',
];

const TEENS_M = [
  'dziesiąty',
  'jedenasty',
  'dwunasty',
  'trzynasty',
  'czternasty',
  'piętnasty',
  'szesnasty',
  'siedemnasty',
  'osiemnasty',
  'dziewiętnasty',
];

const TEENS_GEN = [
  'dziesiątego',
  'jedenastego',
  'dwunastego',
  'trzynastego',
  'czternastego',
  'piętnastego',
  'szesnastego',
  'siedemnastego',
  'osiemnastego',
  'dziewiętnastego',
];

const TENS_M = [
  '',
  '',
  'dwudziesty',
  'trzydziesty',
  'czterdziesty',
  'pięćdziesiąty',
  'sześćdziesiąty',
  'siedemdziesiąty',
  'osiemdziesiąty',
  'dziewięćdziesiąty',
];

const TENS_GEN = [
  '',
  '',
  'dwudziestego',
  'trzydziestego',
  'czterdziestego',
  'pięćdziesiątego',
  'sześćdziesiątego',
  'siedemdziesiątego',
  'osiemdziesiątego',
  'dziewięćdziesiątego',
];

const HUNDREDS_CARDINAL = [
  '',
  'sto',
  'dwieście',
  'trzysta',
  'czterysta',
  'pięćset',
  'sześćset',
  'siedemset',
  'osiemset',
  'dziewięćset',
];

const HUNDREDS_ORDINAL_M = [
  '',
  'setny',
  'dwusetny',
  'trzechsetny',
  'czterechsetny',
  'pięćsetny',
  'sześćsetny',
  'siedemsetny',
  'osiemsetny',
  'dziewięćsetny',
];

const HUNDREDS_ORDINAL_GEN = [
  '',
  'setnego',
  'dwusetnego',
  'trzechsetnego',
  'czterechsetnego',
  'pięćsetnego',
  'sześćsetnego',
  'siedemsetnego',
  'osiemsetnego',
  'dziewięćsetnego',
];

export function ordinalPl(n: number, form: OrdinalForm): string {
  if (!Number.isInteger(n) || n < 1 || n > 999) {
    return String(n);
  }

  const units = form === 'm' ? UNITS_M : UNITS_GEN;
  const teens = form === 'm' ? TEENS_M : TEENS_GEN;
  const tens = form === 'm' ? TENS_M : TENS_GEN;
  const hundredsOrd = form === 'm' ? HUNDREDS_ORDINAL_M : HUNDREDS_ORDINAL_GEN;

  const h = Math.floor(n / 100);
  const rem = n % 100;
  const parts: string[] = [];

  if (h > 0) {
    if (rem === 0) {
      return hundredsOrd[h];
    }
    parts.push(HUNDREDS_CARDINAL[h]);
  }

  if (rem >= 10 && rem <= 19) {
    parts.push(teens[rem - 10]);
  } else {
    const t = Math.floor(rem / 10);
    const u = rem % 10;
    if (t > 0) {
      parts.push(tens[t]);
    }
    if (u > 0) {
      parts.push(units[u]);
    }
  }

  return parts.join(' ');
}
