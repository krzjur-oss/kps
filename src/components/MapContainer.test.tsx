// @vitest-environment jsdom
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

describe('MapContainer — cykl życia Leaflet i obsługa błędów kafli', () => {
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
    // StrictMode montuje -> odmontowuje -> montuje: pierwsza instancja musi być usunięta, aktywna zostaje dokładnie jedna
    expect(maps.length).toBe(2);
    expect(maps[0].removeCalls).toBe(1);
    expect(maps[1].removeCalls).toBe(0);
    expect(leafletRegistry.current!.getCurrentMap()).toBe(maps[1]);

    unmount();
    expect(maps[1].stopCalls).toBeGreaterThanOrEqual(1);
    expect(maps[1].removeCalls).toBe(1);
    expect(leafletRegistry.current!.getCurrentMap()).toBeNull();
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

  it('pokazuje komunikat przy błędzie kafli (tileerror) i czyści go po ponowieniu lub tileload', () => {
    const onSelectEvent = vi.fn();
    const setMapTheme = vi.fn();

    render(
      <MapContainer
        events={introJourney.events}
        activeEventId={1}
        onSelectEvent={onSelectEvent}
        mapTheme="satellite"
        setMapTheme={setMapTheme}
        showFullRoute={true}
        activeJourney={introJourney}
      />
    );

    const mapRecord = leafletRegistry.current!.getCurrentMap()!;
    const activeLayer = mapRecord.tileLayers[mapRecord.tileLayers.length - 1];
    expect(activeLayer.url).toContain('arcgisonline.com');

    expect(screen.queryByRole('status')).toBeNull();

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
