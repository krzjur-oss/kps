// @vitest-environment jsdom
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { StrictMode } from 'react';
import { render, screen, act, fireEvent, cleanup } from '@testing-library/react';
import { createLeafletMockRegistry } from '../test/leafletMock';
import { introJourney } from '../data/journeys/intro';
import type { Journey } from '../data/journeys/types';

const leafletRegistry = vi.hoisted(() => ({
  current: null as ReturnType<typeof createLeafletMockRegistry> | null,
}));

vi.mock('leaflet', async () => {
  const { createLeafletMockRegistry: createRegistry } = await import('../test/leafletMock');
  const reg = createRegistry();
  leafletRegistry.current = reg;
  return { default: reg.LMock };
});

import MapContainer from './MapContainer';

const secondJourney: Journey = {
  ...structuredClone(introJourney),
  id: 'mock_second_journey',
  title: 'Druga Trasa',
  mapCenter: [32.5, 35.2],
  mapZoom: 8,
};

describe('MapContainer — cykl życia Leaflet, OSM/Esri oraz zabezpieczenia XSS', () => {
  beforeEach(() => {
    cleanup();
    leafletRegistry.current?.reset();
  });

  it('inicjalizuje jedną mapę nawet w React StrictMode i sprząta zasoby po odmontowaniu', () => {
    const onSelectEvent = vi.fn();
    const setMapTheme = vi.fn();

    const { unmount } = render(
      <StrictMode>
        <MapContainer
          events={introJourney.events}
          activeEventId={1}
          onSelectEvent={onSelectEvent}
          mapTheme="standard"
          setMapTheme={setMapTheme}
          showFullRoute={true}
          activeJourney={introJourney}
        />
      </StrictMode>
    );

    const maps = leafletRegistry.current!.getMaps();
    expect(maps.length).toBe(2);
    expect(maps[0].removeCalls).toBe(1);
    expect(maps[1].removeCalls).toBe(0);
    expect(leafletRegistry.current!.getCurrentMap()).toBe(maps[1]);

    unmount();
    expect(maps[1].stopCalls).toBeGreaterThanOrEqual(1);
    expect(maps[1].removeCalls).toBe(1);
    expect(leafletRegistry.current!.getCurrentMap()).toBeNull();
  });

  it('używa dokładnego endpointu tile.openstreetmap.org bez subdomen i z poprawną atrybucją ODbL', () => {
    render(
      <MapContainer
        events={introJourney.events}
        activeEventId={1}
        onSelectEvent={vi.fn()}
        mapTheme="standard"
        setMapTheme={vi.fn()}
        showFullRoute={true}
        activeJourney={introJourney}
      />
    );

    const mapRecord = leafletRegistry.current!.getCurrentMap()!;
    const layer = mapRecord.tileLayers[0];
    expect(layer.url).toBe('https://tile.openstreetmap.org/{z}/{x}/{y}.png');
    expect(layer.url).not.toContain('{s}');
    expect(layer.options.subdomains).toEqual([]);
    expect(String(layer.options.attribution)).toContain('OpenStreetMap');
    expect(String(layer.options.attribution)).toContain('rel="noopener noreferrer"');
  });

  it('ukrywa domyślnie przycisk warstwy Esri World Imagery, nie wysyła żądań do arcgisonline.com i używa wyłącznie OpenStreetMap', () => {
    const setMapTheme = vi.fn();
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const { rerender } = render(
      <MapContainer
        events={introJourney.events}
        activeEventId={1}
        onSelectEvent={vi.fn()}
        mapTheme="standard"
        setMapTheme={setMapTheme}
        showFullRoute={true}
        activeJourney={introJourney}
      />
    );

    expect(screen.queryByRole('button', { name: /Teren \/ Satelita/i })).toBeNull();
    expect(screen.queryByText(/niedostępna/i)).toBeNull();
    expect(document.getElementById('map-satellite-unavailable-notice')).toBeNull();

    // Nawet przy przekazaniu mapTheme="satellite" komponent nie ładuje Esri i spada do OSM
    rerender(
      <MapContainer
        events={introJourney.events}
        activeEventId={1}
        onSelectEvent={vi.fn()}
        mapTheme="satellite"
        setMapTheme={setMapTheme}
        showFullRoute={true}
        activeJourney={introJourney}
      />
    );

    const mapRecord = leafletRegistry.current!.getCurrentMap()!;
    expect(mapRecord.tileLayers.every((l) => !l.url.includes('arcgisonline.com'))).toBe(true);
    expect(mapRecord.tileLayers[mapRecord.tileLayers.length - 1].url).toBe(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
    );
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('konfiguracja Workbox w vite.config.ts cacheuje wyłącznie dokładny host tile.openstreetmap.org i nie zawiera reguły Esri', () => {
    const viteConfigSrc = fs.readFileSync(path.resolve(process.cwd(), 'vite.config.ts'), 'utf8');
    expect(viteConfigSrc).toContain('https:\\/\\/tile\\.openstreetmap\\.org\\/.*');
    expect(viteConfigSrc).not.toContain('*.tile\\.openstreetmap\\.org');
    expect(viteConfigSrc).not.toContain('server.arcgisonline.com');

    const osmRegex = /^https:\/\/tile\.openstreetmap\.org\/.*/i;
    expect(osmRegex.test('https://tile.openstreetmap.org/8/152/104.png')).toBe(true);
    expect(osmRegex.test('https://a.tile.openstreetmap.org/8/152/104.png')).toBe(false);
    expect(osmRegex.test('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/8/104/152')).toBe(false);
  });

  it('wywołuje onSelectEvent po kliknięciu markera, obsługuje zoom i przelatuje przy zmianie trasy', () => {
    const onSelectEvent = vi.fn();
    const setMapTheme = vi.fn();

    const { rerender } = render(
      <MapContainer
        events={introJourney.events}
        activeEventId={1}
        onSelectEvent={onSelectEvent}
        mapTheme="standard"
        setMapTheme={setMapTheme}
        showFullRoute={true}
        activeJourney={introJourney}
      />
    );

    const mapRecord = leafletRegistry.current!.getCurrentMap()!;
    expect(mapRecord.markers.length).toBe(introJourney.events.length);

    const secondMarkerEl = mapRecord.markers[1].element;
    expect(secondMarkerEl.getAttribute('aria-label')).toContain(`Stacja ${introJourney.events[1].id}`);

    fireEvent.click(secondMarkerEl);
    expect(onSelectEvent).toHaveBeenCalledWith(introJourney.events[1].id);

    fireEvent.click(screen.getByLabelText('Przybliż mapę'));
    fireEvent.click(screen.getByLabelText('Oddal mapę'));
    fireEvent.click(screen.getByLabelText('Zresetuj widok na całą trasę'));
    expect(mapRecord.zoomInCalls).toBe(1);
    expect(mapRecord.zoomOutCalls).toBe(1);
    expect(mapRecord.flyToBoundsCalls).toBe(1);

    rerender(
      <MapContainer
        events={secondJourney.events}
        activeEventId={1}
        onSelectEvent={onSelectEvent}
        mapTheme="standard"
        setMapTheme={setMapTheme}
        showFullRoute={true}
        activeJourney={secondJourney}
      />
    );

    expect(
      mapRecord.flyToCalls.some(
        (call) => call.center[0] === secondJourney.mapCenter[0] && call.zoom === secondJourney.mapZoom
      )
    ).toBe(true);
  });

  it('chroni markery i tooltipy Leaflet przed XSS dla złośliwej nazwy, lokalizacji, ID i klasy okresu', () => {
    const xssJourney: Journey = structuredClone(introJourney);
    const maliciousId = '<img src=x onerror=alert(1)>' as unknown as number;
    const maliciousPeriodKey = 'xss_period';
    const basePeriod = Object.values(xssJourney.periods)[0];
    xssJourney.periods = {
      [maliciousPeriodKey]: {
        ...basePeriod,
        id: maliciousPeriodKey,
        label: 'Test XSS',
        description: 'Test',
        markerBg: 'bg-[#123456]" onclick="alert(1)',
      },
    };
    xssJourney.events = [
      {
        ...xssJourney.events[0],
        id: maliciousId,
        period: maliciousPeriodKey,
        name: '<script>alert("xss-name")</script>Jerozolima',
        locationName: '<img src=x onerror="alert(2)">Syjon',
      },
    ];

    render(
      <MapContainer
        events={xssJourney.events}
        activeEventId={maliciousId}
        onSelectEvent={vi.fn()}
        mapTheme="standard"
        setMapTheme={vi.fn()}
        showFullRoute={true}
        activeJourney={xssJourney}
      />
    );

    const mapRecord = leafletRegistry.current!.getCurrentMap()!;
    const marker = mapRecord.markers[0];

    expect(marker.element.querySelectorAll('img, script, iframe').length).toBe(0);
    expect(marker.element.innerHTML).not.toContain('onclick="alert(1)"');
    expect(marker.element.textContent).toContain('<img src=x onerror=alert(1)>');

    const tooltip = marker.tooltipContent as HTMLElement;
    expect(tooltip).toBeInstanceOf(HTMLElement);
    expect(tooltip.querySelectorAll('img, script, iframe').length).toBe(0);
    expect(tooltip.textContent).toContain('<script>alert("xss-name")</script>Jerozolima');
    expect(tooltip.textContent).toContain('<img src=x onerror="alert(2)">Syjon');
  });

  it('pokazuje komunikat przy błędzie kafli (tileerror) i czyści go po ponowieniu lub tileload', () => {
    const onSelectEvent = vi.fn();
    const setMapTheme = vi.fn();

    render(
      <MapContainer
        events={introJourney.events}
        activeEventId={1}
        onSelectEvent={onSelectEvent}
        mapTheme="standard"
        setMapTheme={setMapTheme}
        showFullRoute={true}
        activeJourney={introJourney}
      />
    );

    const mapRecord = leafletRegistry.current!.getCurrentMap()!;
    const activeLayer = mapRecord.tileLayers[mapRecord.tileLayers.length - 1];
    expect(activeLayer.url).toBe('https://tile.openstreetmap.org/{z}/{x}/{y}.png');

    expect(document.getElementById('map-tile-error-banner')).toBeNull();

    act(() => {
      activeLayer.emit('tileerror');
    });

    expect(screen.getByText(/Nie udało się pobrać części kafelków mapy/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Ponów/i }));
    expect(activeLayer.redrawCount).toBe(1);
    expect(screen.queryByText(/Nie udało się pobrać części kafelków mapy/i)).toBeNull();

    act(() => {
      activeLayer.emit('tileerror');
    });
    expect(screen.getByText(/Nie udało się pobrać części kafelków mapy/i)).toBeInTheDocument();

    act(() => {
      activeLayer.emit('tileload');
    });
    expect(screen.queryByText(/Nie udało się pobrać części kafelków mapy/i)).toBeNull();
  });
});
