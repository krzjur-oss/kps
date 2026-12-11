import type { Journey, JourneyEvent, JourneyPeriod } from './types';
import { BT_FULL_TEXT_ENABLED } from '../../lib/contentCompliance';

export interface JourneyValidationIssue {
  journeyId: string;
  eventId?: number | string;
  field: string;
  message: string;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isFiniteInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
}

export function formatValidationIssue(issue: JourneyValidationIssue): string {
  const eventPart = issue.eventId !== undefined ? ` wydarzenie=${issue.eventId}` : '';
  return `[trasa=${issue.journeyId}${eventPart} pole=${issue.field}] ${issue.message}`;
}

export function validateJourney(journey: Journey): JourneyValidationIssue[] {
  const issues: JourneyValidationIssue[] = [];
  const journeyId = isNonEmptyString(journey?.id) ? journey.id : '<brak-id>';

  const pushIssue = (field: string, message: string, eventId?: number | string) => {
    issues.push({ journeyId, eventId, field, message });
  };

  if (!isNonEmptyString(journey?.id)) {
    pushIssue('id', 'Wymagane niepuste ID trasy.');
  }
  if (!isNonEmptyString(journey?.title)) {
    pushIssue('title', 'Wymagany niepusty tytuł trasy.');
  }
  if (!isNonEmptyString(journey?.subtitle)) {
    pushIssue('subtitle', 'Wymagany niepusty podtytuł trasy.');
  }
  if (!isNonEmptyString(journey?.description)) {
    pushIssue('description', 'Wymagany niepusty opis trasy.');
  }
  if (!isNonEmptyString(journey?.era)) {
    pushIssue('era', 'Wymagane niepuste określenie epoki.');
  }

  // Walidacja mapCenter i mapZoom
  if (!Array.isArray(journey?.mapCenter) || journey.mapCenter.length !== 2) {
    pushIssue('mapCenter', 'Pole mapCenter musi być tablicą [lat, lng].');
  } else {
    const [centerLat, centerLng] = journey.mapCenter;
    if (!isFiniteInRange(centerLat, -90, 90)) {
      pushIssue('mapCenter[0]', `Niepoprawna szerokość geograficzna mapCenter: ${String(centerLat)}.`);
    }
    if (!isFiniteInRange(centerLng, -180, 180)) {
      pushIssue('mapCenter[1]', `Niepoprawna długość geograficzna mapCenter: ${String(centerLng)}.`);
    }
  }

  if (!isFiniteInRange(journey?.mapZoom, 1, 20)) {
    pushIssue('mapZoom', `Pole mapZoom musi być liczbą z zakresu 1..20 (otrzymano: ${String(journey?.mapZoom)}).`);
  }

  // Walidacja słownika okresów
  const periods = journey?.periods;
  if (!periods || typeof periods !== 'object' || Object.keys(periods).length === 0) {
    pushIssue('periods', 'Trasa musi definiować co najmniej jeden okres w polu periods.');
  } else {
    for (const [periodKey, periodValue] of Object.entries(periods) as [string, JourneyPeriod][]) {
      if (!periodValue || typeof periodValue !== 'object') {
        pushIssue(`periods.${periodKey}`, 'Obiekt okresu jest niepoprawny.');
        continue;
      }
      if (periodValue.id !== periodKey) {
        pushIssue(
          `periods.${periodKey}.id`,
          `Klucz okresu "${periodKey}" nie jest zgodny z jego polem id "${String(periodValue.id)}".`
        );
      }
      if (!isNonEmptyString(periodValue.label)) {
        pushIssue(`periods.${periodKey}.label`, 'Okres musi mieć niepustą etykietę (label).');
      }
      if (!isNonEmptyString(periodValue.markerBg)) {
        pushIssue(`periods.${periodKey}.markerBg`, 'Okres musi mieć zdefiniowane pole markerBg.');
      }
    }
  }

  // Walidacja tablicy wydarzeń
  if (!Array.isArray(journey?.events) || journey.events.length === 0) {
    pushIssue('events', 'Trasa musi zawierać co najmniej jedno wydarzenie (niepusta tablica events).');
    return issues;
  }

  const seenEventIds = new Set<number>();
  const seenChronologyOrders = new Set<number>();

  const requiredStringEventFields: Array<keyof JourneyEvent> = [
    'name',
    'locationName',
    'period',
    'periodLabel',
    'bibleRef',
    'desc',
    'fullDesc',
    'iconName',
  ];

  for (const event of journey.events) {
    const evId = event?.id;

    if (typeof evId !== 'number' || !Number.isInteger(evId) || evId <= 0) {
      pushIssue('id', `ID wydarzenia musi być dodatnią liczbą całkowitą (otrzymano: ${String(evId)}).`, String(evId));
    } else if (seenEventIds.has(evId)) {
      pushIssue('id', `Zduplikowane ID wydarzenia: ${evId}.`, evId);
    } else {
      seenEventIds.add(evId);
    }

    for (const field of requiredStringEventFields) {
      if (!isNonEmptyString(event?.[field])) {
        pushIssue(String(field), `Brak wymaganego niepustego pola "${String(field)}".`, evId);
      }
    }

    if (BT_FULL_TEXT_ENABLED) {
      if (!isNonEmptyString(event?.biblicalText)) {
        pushIssue('biblicalText', 'Brak wymaganego niepustego pola "biblicalText".', evId);
      }
    } else {
      if (typeof event?.biblicalText !== 'string' || event.biblicalText.trim().length > 0) {
        pushIssue(
          'biblicalText',
          'W trybie zgodności licencyjnej pole "biblicalText" musi pozostać puste do czasu potwierdzenia licencji BT.',
          evId
        );
      }
      if (typeof event?.fullDesc === 'string' && /\*\*Czytanie\s*\(/i.test(event.fullDesc)) {
        pushIssue(
          'fullDesc',
          'Pole "fullDesc" nie może zawierać dosłownego bloku "**Czytanie (...)**" bez potwierdzonej licencji BT.',
          evId
        );
      }
    }

    if (!isFiniteInRange(event?.lat, -90, 90)) {
      pushIssue('lat', `Szerokość geograficzna poza zakresem [-90, 90]: ${String(event?.lat)}.`, evId);
    }
    if (!isFiniteInRange(event?.lng, -180, 180)) {
      pushIssue('lng', `Długość geograficzna poza zakresem [-180, 180]: ${String(event?.lng)}.`, evId);
    }

    if (periods && isNonEmptyString(event?.period) && !Object.prototype.hasOwnProperty.call(periods, event.period)) {
      pushIssue('period', `Okres "${event.period}" nie istnieje w journey.periods.`, evId);
    }

    const order = event?.chronologyOrder;
    if (typeof order !== 'number' || !Number.isFinite(order) || order <= 0) {
      pushIssue('chronologyOrder', `Pole chronologyOrder musi być liczbą dodatnią (otrzymano: ${String(order)}).`, evId);
    } else if (seenChronologyOrders.has(order)) {
      pushIssue('chronologyOrder', `Zduplikowana wartość chronologyOrder: ${order}.`, evId);
    } else {
      seenChronologyOrders.add(order);
    }
  }

  return issues;
}

export function assertValidJourney(journey: Journey): void {
  const issues = validateJourney(journey);
  if (issues.length > 0) {
    const details = issues.map(formatValidationIssue).join('\n');
    throw new Error(`Błąd walidacji trasy "${journey?.id ?? '<brak-id>'}":\n${details}`);
  }
}
