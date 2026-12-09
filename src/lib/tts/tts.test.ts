import { describe, it, expect } from 'vitest';
import {
  listPolishVoices,
  pickPolishVoice,
  stripMarkdown,
  ordinalPl,
  expandScriptureRefs,
  splitIntoChunks,
  applyPronunciations,
  resolveNarrationSource,
  prepareSpeechText,
  expandPolishAbbreviations,
  buildSummarySpeechSegments,
  buildBiblicalSpeechSegments,
  buildGuidedStationSegments,
  DIGNIFIED_PAUSES_MS,
  DIGNIFIED_SPEECH_RATE,
  DIGNIFIED_SPEECH_PITCH,
  BT_BOOK_NAMES,
} from './index';

function makeVoice(lang: string, name: string, localService = false): SpeechSynthesisVoice {
  return {
    lang,
    name,
    localService,
    default: false,
    voiceURI: name,
  } as SpeechSynthesisVoice;
}

describe('pickPolishVoice', () => {
  it('zwraca null, gdy brak polskich głosów', () => {
    const voices = [makeVoice('en-US', 'English'), makeVoice('de-DE', 'German', true)];
    expect(pickPolishVoice(voices)).toBeNull();
  });

  it('preferuje lokalny polski głos nad zdalnym', () => {
    const remote = makeVoice('pl-PL', 'Google polski', false);
    const local = makeVoice('pl-PL', 'Zosia', true);
    expect(pickPolishVoice([remote, local])?.name).toBe('Zosia');
  });

  it('wybiera głos z lang zaczynającym się od pl (np. pl_PL)', () => {
    const v = makeVoice('pl_PL', 'Polski', false);
    expect(pickPolishVoice([v])?.name).toBe('Polski');
  });
});

describe('stripMarkdown', () => {
  it('usuwa nagłówki, listy, pogrubienia, kursywy, linki i backslashe oraz zamienia \\n na pauzy', () => {
    const input = '### Tytuł sekcji\n- **Pierwszy** punkt z *kursywą* i [linkiem](https://example.com)\n2. Drugi\\ punkt';
    expect(stripMarkdown(input)).toBe(
      'Tytuł sekcji. Pierwszy punkt z kursywą i linkiem. Drugi punkt.'
    );
  });

  it('nie dubluje kropek na końcach zdań przed nową linią', () => {
    expect(stripMarkdown('Zdanie pierwsze.\nZdanie drugie!')).toBe('Zdanie pierwsze. Zdanie drugie!');
  });
});

describe('ordinalPl', () => {
  it('poprawnie odmienia liczebniki 1–176 w mianowniku i dopełniaczu', () => {
    expect(ordinalPl(1, 'm')).toBe('pierwszy');
    expect(ordinalPl(2, 'm')).toBe('drugi');
    expect(ordinalPl(11, 'm')).toBe('jedenasty');
    expect(ordinalPl(27, 'gen')).toBe('dwudziestego siódmego');
    expect(ordinalPl(29, 'gen')).toBe('dwudziestego dziewiątego');
    expect(ordinalPl(31, 'gen')).toBe('trzydziestego pierwszego');
    expect(ordinalPl(35, 'm')).toBe('trzydziesty piąty');
    expect(ordinalPl(100, 'm')).toBe('setny');
    expect(ordinalPl(119, 'm')).toBe('sto dziewiętnasty');
    expect(ordinalPl(176, 'm')).toBe('sto siedemdziesiąty szósty');
    expect(ordinalPl(176, 'gen')).toBe('sto siedemdziesiątego szóstego');
  });
});

describe('expandScriptureRefs', () => {
  it('rozwija pojedynczy werset: Rdz 2, 11', () => {
    expect(expandScriptureRefs('Rdz 2, 11')).toBe(
      'Księga Rodzaju, rozdział drugi, wiersz jedenasty'
    );
  });

  it('rozwija zakres wierszy: Rdz 35, 27-29', () => {
    expect(expandScriptureRefs('Rdz 35, 27-29')).toBe(
      'Księga Rodzaju, rozdział trzydziesty piąty, wiersze od dwudziestego siódmego do dwudziestego dziewiątego'
    );
  });

  it('rozwija zakres rozdziałów: Rdz 29-31', () => {
    expect(expandScriptureRefs('Rdz 29-31')).toBe(
      'Księga Rodzaju, rozdziały od dwudziestego dziewiątego do trzydziestego pierwszego'
    );
  });

  it('obsługuje średnik jako kolejne fragmenty tej samej księgi: Rdz 35, 27-29; 49, 31', () => {
    expect(expandScriptureRefs('Rdz 35, 27-29; 49, 31')).toBe(
      'Księga Rodzaju, rozdział trzydziesty piąty, wiersze od dwudziestego siódmego do dwudziestego dziewiątego; rozdział czterdziesty dziewiąty, wiersz trzydziesty pierwszy'
    );
  });

  it('rozwija księgi z cyfrą: 1 Krl 12, 28', () => {
    expect(expandScriptureRefs('1 Krl 12, 28')).toBe(
      'Pierwsza Księga Królewska, rozdział dwunasty, wiersz dwudziesty ósmy'
    );
  });

  it('obsługuje brak spacji po przecinku: J 1,28', () => {
    expect(expandScriptureRefs('J 1,28')).toBe(
      'Ewangelia według świętego Jana, rozdział pierwszy, wiersz dwudziesty ósmy'
    );
  });

  it('obsługuje wariant 1 Król oraz pozostawia Genesis 10 bez zmian', () => {
    expect(expandScriptureRefs('1 Król 17, 1')).toBe(
      'Pierwsza Księga Królewska, rozdział siedemnasty, wiersz pierwszy'
    );
    expect(expandScriptureRefs('Tablica Narodów (Genesis 10)')).toBe(
      'Tablica Narodów (Genesis 10)'
    );
  });

  it('obsługuje Ewangelie i Listy w pełnym brzmieniu', () => {
    expect(expandScriptureRefs('Mt 5, 1')).toBe(
      'Ewangelia według świętego Mateusza, rozdział piąty, wiersz pierwszy'
    );
    expect(expandScriptureRefs('Rz 8, 28')).toBe(
      'List do Rzymian, rozdział ósmy, wiersz dwudziesty ósmy'
    );
    expect(expandScriptureRefs('1 Kor 13, 4')).toBe(
      'Pierwszy List do Koryntian, rozdział trzynasty, wiersz czwarty'
    );
    expect(expandScriptureRefs('Ap 1, 9')).toBe(
      'Apokalipsa świętego Jana, rozdział pierwszy, wiersz dziewiąty'
    );
  });

  it('obsługuje dwie różne księgi po średniku: Ap 1, 9; J 19, 26-27', () => {
    expect(expandScriptureRefs('Ap 1, 9; J 19, 26-27')).toBe(
      'Apokalipsa świętego Jana, rozdział pierwszy, wiersz dziewiąty; Ewangelia według świętego Jana, rozdział dziewiętnasty, wiersze od dwudziestego szóstego do dwudziestego siódmego'
    );
  });

  it('obsługuje zakres międzyrozdziałowy: Dn 10, 1 - 12, 13', () => {
    expect(expandScriptureRefs('Dn 10, 1 - 12, 13')).toBe(
      'Księga Daniela, od rozdziału dziesiątego, wiersz pierwszy, do rozdziału dwunastego, wiersz trzynasty'
    );
  });

  it('obsługuje wiersze rozdzielone kropką: Dz 13, 14. 46', () => {
    expect(expandScriptureRefs('Dz 13, 14. 46')).toBe(
      'Dzieje Apostolskie, rozdział trzynasty, wiersze czternasty i czterdziesty szósty'
    );
  });

  it('obsługuje pojedynczy rozdział: 1 Mch 8', () => {
    expect(expandScriptureRefs('1 Mch 8')).toBe(
      'Pierwsza Księga Machabejska, rozdział ósmy'
    );
  });

  it('nie przekształca zwykłych liczb ani dat typu 1948 r.', () => {
    expect(expandScriptureRefs('W roku 1948 lub I w. n.e. w Jerozolimie.')).toBe(
      'W roku 1948 lub I w. n.e. w Jerozolimie.'
    );
  });

  it('zawiera pełny słownik skrótów Biblii Tysiąclecia', () => {
    const requiredAbbrs = [
      'Rdz', 'Wj', 'Kpł', 'Lb', 'Pwt', 'Joz', 'Sdz', 'Rt', '1 Sm', '2 Sm',
      '1 Krl', '2 Krl', '1 Krn', '2 Krn', 'Ezd', 'Ne', 'Tb', 'Jdt', 'Est',
      '1 Mch', '2 Mch', 'Hi', 'Ps', 'Prz', 'Koh', 'Pnp', 'Mdr', 'Syr',
      'Iz', 'Jr', 'Lm', 'Ba', 'Ez', 'Dn', 'Oz', 'Jl', 'Am', 'Ab', 'Jon',
      'Mi', 'Na', 'Ha', 'So', 'Ag', 'Za', 'Ml',
      'Mt', 'Mk', 'Łk', 'J', 'Dz', 'Rz', '1 Kor', '2 Kor', 'Ga', 'Ef',
      'Flp', 'Kol', '1 Tes', '2 Tes', '1 Tm', '2 Tm', 'Tt', 'Flm', 'Hbr',
      'Jk', '1 P', '2 P', '1 J', '2 J', '3 J', 'Jud', 'Ap',
    ];
    for (const abbr of requiredAbbrs) {
      expect(BT_BOOK_NAMES[abbr]).toBeTruthy();
    }
  });
});

describe('splitIntoChunks', () => {
  it('dzieli długi tekst po granicach zdań nie przekraczając limitu ok. 180 znaków', () => {
    const s1 = 'Pierwsze długie zdanie opisujące podróż patriarchy Abrahama z Ur chaldejskiego do ziemi Kanaan.';
    const s2 = 'Drugie zdanie opisujące kolejne etapy wędrówki przez Sychem, Betel i Hebron w Ziemi Obiecanej.';
    const s3 = 'Trzecie krótkie zdanie.';
    const chunks = splitIntoChunks(`${s1} ${s2} ${s3}`, 180);
    expect(chunks.length).toBeGreaterThanOrEqual(2);
    for (const chunk of chunks) {
      expect(chunk.length).toBeLessThanOrEqual(180);
    }
  });
});

describe('applyPronunciations & resolveNarrationSource & prepareSpeechText', () => {
  it('podmienia terminy według słownika wymowy i domyślnie nic nie psuje', () => {
    expect(applyPronunciations('Ur chaldejskie')).toBe('Ur chaldejskie');
    expect(applyPronunciations('Wizytacja w Beer-Szeba', { 'Beer-Szeba': 'Ber-Szeba' })).toBe(
      'Wizytacja w Ber-Szeba'
    );
  });

  it('zwraca tryb tts gdy brak nagrania audio w manifeście', async () => {
    const source = await resolveNarrationSource('intro', 1, 'Tekst testowy', {});
    expect(source.mode).toBe('tts');
    expect(source.text).toBe('Tekst testowy');
  });

  it('zwraca tryb audio gdy nagranie istnieje w manifeście', async () => {
    const source = await resolveNarrationSource('intro', 1, 'Tekst testowy', {
      '/audio/intro/1.mp3': true,
    });
    expect(source.mode).toBe('audio');
    expect(source.audioUrl).toBe('/audio/intro/1.mp3');
  });

  it('prepareSpeechText łączy stripMarkdown i expandScriptureRefs', () => {
    const prepared = prepareSpeechText(
      'Stacja 1',
      'Opis krótki.',
      '**Kontekst:** Zobacz (Rdz 2, 11).'
    );
    expect(prepared).toContain('Stacja 1.');
    expect(prepared).toContain('Księga Rodzaju, rozdział drugi, wiersz jedenasty');
    expect(prepared).not.toContain('**');
  });
});

describe('Dignified prosody & voice selection', () => {
  it('listPolishVoices zwraca posortowane polskie głosy i pickPolishVoice uwzględnia wybrany głos', () => {
    const paul = makeVoice('pl-PL', 'Paulina', false);
    const zosia = makeVoice('pl-PL', 'Zosia', true);
    const en = makeVoice('en-US', 'Samantha', true);

    const list = listPolishVoices([en, paul, zosia]);
    expect(list.map((v) => v.name)).toEqual(['Zosia', 'Paulina']);
    expect(pickPolishVoice([en, paul, zosia], 'Paulina')?.name).toBe('Paulina');
    expect(pickPolishVoice([en, paul, zosia], 'Nieistniejący')?.name).toBe('Zosia');
    expect(DIGNIFIED_SPEECH_RATE).toBeLessThan(1);
    expect(DIGNIFIED_SPEECH_PITCH).toBeLessThanOrEqual(1);
  });

  it('expandPolishAbbreviations rozwija skróty z poszanowaniem odmiany i usuwa odsyłacze przypisów', () => {
    const input =
      'Misja św. Pawła oraz św. Paweł w I w. n.e., ok. 586 r. p.n.e., m.in. w Antiochii (patrz: przyp. do w. 3).';
    const out = expandPolishAbbreviations(input);
    expect(out).toContain('świętego Pawła');
    expect(out).toContain('święty Paweł');
    expect(out).toContain('pierwszego wieku naszej ery');
    expect(out).toContain('około 586 roku przed naszą erą');
    expect(out).toContain('między innymi');
    expect(out).not.toContain('patrz:');
  });

  it('buildBiblicalSpeechSegments usuwa numery wersetów, zapowiada księgi (w tym z cyfrą) i dodaje pauzy', () => {
    const multiText =
      '**1 Mch 1, 1-2**\n**1** Aleksander podbił kraje.\n\n**Ps 122, 1**\n**1** Uradowałem się.';
    const segs = buildBiblicalSpeechSegments('1 Mch 1, 1-2; Ps 122, 1', multiText);

    expect(segs[0].text).toContain('Czytanie: Pierwsza Księga Machabejska');
    expect(segs[0].pauseAfterMs).toBe(DIGNIFIED_PAUSES_MS.refAnnouncement);
    expect(segs[1].text).toBe('Aleksander podbił kraje.');
    expect(segs[1].pauseAfterMs).toBe(DIGNIFIED_PAUSES_MS.scriptureBlock);
    expect(segs[2].text).toContain('Czytanie: Księga Psalmów');
    expect(segs[3].text).toBe('Uradowałem się.');
  });

  it('buildGuidedStationSegments łączy opis stacji, pauzę kontemplacyjną i pełny tekst biblijny', () => {
    const segs = buildGuidedStationSegments({
      name: 'Jerozolima',
      desc: 'Stolica pokoju.',
      fullDesc: 'Pierwsze zdanie. Drugie zdanie.\n\nDrugi akapit.',
      bibleRef: 'Ps 122, 1',
      biblicalText: '**1** Uradowałem się.',
    });

    const leadIdx = segs.findIndex((s) => s.text.includes('Drugi akapit.'));
    expect(leadIdx).toBeGreaterThan(0);
    expect(segs[leadIdx].pauseAfterMs).toBe(DIGNIFIED_PAUSES_MS.scriptureLeadIn);
    expect(segs[leadIdx + 1].text).toContain('Czytanie: Księga Psalmów');
    expect(segs[segs.length - 1].text).toBe('Uradowałem się.');
  });

  it('buildSummarySpeechSegments przypisuje dłuższą pauzę po tytule stacji', () => {
    const segs = buildSummarySpeechSegments('Betlejem', 'Narodziny Jezusa.', 'Kontekst.');
    expect(segs[0].pauseAfterMs).toBe(DIGNIFIED_PAUSES_MS.title);
    expect(segs.length).toBe(3);
  });
});
