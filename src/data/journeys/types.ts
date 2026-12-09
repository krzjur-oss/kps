export interface JourneyEvent {
  id: number;
  name: string;
  locationName: string;
  lat: number;
  lng: number;
  period: string;
  periodLabel: string;
  bibleRef: string;
  desc: string;
  fullDesc: string;
  biblicalText: string;
  iconName: string;
  chronologyOrder: number;
}

export interface JourneyPeriod {
  id: string;
  label: string;
  colorClass: string;
  markerBg: string;
  markerRing: string;
  textColor: string;
  description: string;
}

export interface Journey {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  era: string;
  mapCenter: [number, number];
  mapZoom: number;
  periods: Record<string, JourneyPeriod>;
  events: JourneyEvent[];
}
