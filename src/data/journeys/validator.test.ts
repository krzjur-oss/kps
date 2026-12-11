import { describe, it, expect } from 'vitest';
import { journeyLoaders, loadJourney, introJourney, type Journey } from './index';
import { validateJourney, formatValidationIssue } from './validator';

describe('Walidator danych tras (validateJourney)', () => {
  it('wszystkie 23 trasy ładowane przez journeyLoaders przechodzą pełną walidację bez anomalii', async () => {
    const ids = Object.keys(journeyLoaders);
    expect(ids.length).toBe(23);

    const allIssues: string[] = [];

    for (const id of ids) {
      const journey = await loadJourney(id);
      const issues = validateJourney(journey);
      for (const issue of issues) {
        allIssues.push(formatValidationIssue(issue));
      }
    }

    expect(allIssues, `Wykryto anomalie danych:\n${allIssues.join('\n')}`).toEqual([]);
  });

  it('wykrywa duplikat id wydarzenia, duplikat chronologyOrder oraz błędny zakres współrzędnych', () => {
    const sample: Journey = structuredClone(introJourney);
    sample.events[1] = {
      ...sample.events[1],
      id: sample.events[0].id,
      chronologyOrder: sample.events[0].chronologyOrder,
      lat: 95,
      lng: -200,
    };

    const issues = validateJourney(sample);
    const messages = issues.map(formatValidationIssue);

    expect(messages.some((m) => m.includes('trasa=intro') && m.includes('pole=id'))).toBe(true);
    expect(messages.some((m) => m.includes('pole=chronologyOrder'))).toBe(true);
    expect(messages.some((m) => m.includes('pole=lat'))).toBe(true);
    expect(messages.some((m) => m.includes('pole=lng'))).toBe(true);
  });

  it('wykrywa niezgodny klucz okresu, brakujący period w periods oraz błędne mapCenter/mapZoom', () => {
    const sample: Journey = structuredClone(introJourney);
    sample.mapCenter = [Number.NaN, 35];
    sample.mapZoom = 0;
    const firstKey = Object.keys(sample.periods)[0];
    sample.periods[firstKey] = {
      ...sample.periods[firstKey],
      id: 'inny_klucz',
    };
    sample.events[0] = {
      ...sample.events[0],
      period: 'nieistniejacy_okres',
    };

    const issues = validateJourney(sample);
    const fields = issues.map((i) => i.field);

    expect(fields).toContain('mapCenter[0]');
    expect(fields).toContain('mapZoom');
    expect(fields).toContain(`periods.${firstKey}.id`);
    expect(fields).toContain('period');
  });

  it('wykrywa pustą tablicę events, brak wymaganych pól oraz naruszenia trybu zgodności BT bez modyfikacji danych', () => {
    const emptyEvents: Journey = {
      ...structuredClone(introJourney),
      events: [],
    };
    expect(validateJourney(emptyEvents).map((i) => i.field)).toContain('events');

    const invalidFields: Journey = structuredClone(introJourney);
    const originalLat = invalidFields.events[0].lat;
    invalidFields.events[0] = {
      ...invalidFields.events[0],
      bibleRef: '   ',
      biblicalText: '**1** Nieautoryzowany tekst',
      fullDesc: `${invalidFields.events[0].fullDesc}\n\n**Czytanie (Rdz 1, 1):** test`,
    };
    const issues = validateJourney(invalidFields);
    expect(issues.some((i) => i.eventId === invalidFields.events[0].id && i.field === 'bibleRef')).toBe(true);
    expect(issues.some((i) => i.eventId === invalidFields.events[0].id && i.field === 'biblicalText')).toBe(true);
    expect(issues.some((i) => i.eventId === invalidFields.events[0].id && i.field === 'fullDesc')).toBe(true);
    expect(invalidFields.events[0].lat).toBe(originalLat);
  });
});
