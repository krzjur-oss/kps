import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { JourneyEvent, Journey, JourneyPeriod } from '../data/journeysData';
import { ESRI_SATELLITE_ENABLED } from '../lib/contentCompliance';
import { Layers, Compass, AlertTriangle, RotateCw, X } from 'lucide-react';

interface MapContainerProps {
  events: JourneyEvent[];
  activeEventId: number | null;
  onSelectEvent: (id: number) => void;
  mapTheme: 'standard' | 'satellite';
  setMapTheme: (theme: 'standard' | 'satellite') => void;
  showFullRoute: boolean;
  activeJourney: Journey;
}

export default function MapContainer({
  events,
  activeEventId,
  onSelectEvent,
  mapTheme,
  setMapTheme,
  showFullRoute,
  activeJourney
}: MapContainerProps) {
  const mapDivRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const isMapReadyRef = useRef(false);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<{ [key: number]: L.Marker }>({});
  const polylineBackgroundRef = useRef<L.Polyline | null>(null);
  const polylineActiveRef = useRef<L.Polyline | null>(null);
  const prevJourneyIdRef = useRef<string | null>(null);
  const onSelectEventRef = useRef(onSelectEvent);
  onSelectEventRef.current = onSelectEvent;

  const [tileLoadError, setTileLoadError] = useState(false);
  const [esriAttribution, setEsriAttribution] = useState('Tiles &copy; Esri');

  const getReadyMap = (): L.Map | null => {
    const map = mapRef.current;
    if (!map || !isMapReadyRef.current) return null;
    try {
      const container = map.getContainer();
      if (!container || !container.isConnected) return null;
      return map;
    } catch {
      return null;
    }
  };

  // Initialize Map (single instance per container, explicit public API lifecycle)
  useEffect(() => {
    const containerEl = mapDivRef.current;
    if (!containerEl || mapRef.current) return;

    const map = L.map(containerEl, {
      center: activeJourney.mapCenter,
      zoom: activeJourney.mapZoom,
      zoomControl: false, // will place zoom controls manually
      maxZoom: 15,
      minZoom: 4, // Allow lower zoom for expansive Mediterranean travels
    });

    mapRef.current = map;
    isMapReadyRef.current = true;

    // Add scale indicator
    L.control.scale({ position: 'bottomleft' }).addTo(map);

    // Initial size invalidation trigger to prevent gray tiles layout issue
    const initTimer = setTimeout(() => {
      const readyMap = getReadyMap();
      if (readyMap === map) {
        readyMap.invalidateSize();
      }
    }, 150);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        const readyMap = getReadyMap();
        if (readyMap === map) {
          readyMap.invalidateSize();
        }
      });
      resizeObserver.observe(containerEl);
    }

    // Clean up on unmount
    return () => {
      clearTimeout(initTimer);
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      isMapReadyRef.current = false;
      prevJourneyIdRef.current = null;

      if (tileLayerRef.current) {
        try {
          tileLayerRef.current.off();
          map.removeLayer(tileLayerRef.current);
        } catch {
          // ignore
        }
        tileLayerRef.current = null;
      }

      if (mapRef.current === map) {
        mapRef.current = null;
      }
      try {
        map.stop();
        map.remove();
      } catch {
        // ignore if container already detached
      }
    };
  }, []);

  // Resize handler to avoid leaflet grey tile issues on screen rotation/mobile view updates
  useEffect(() => {
    const map = getReadyMap();
    if (!map) return;

    const timer = setTimeout(() => {
      const readyMap = getReadyMap();
      if (readyMap === map) {
        readyMap.invalidateSize();
      }
    }, 200);

    const handleResize = () => {
      const readyMap = getReadyMap();
      if (readyMap === map) {
        readyMap.invalidateSize();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [events, activeJourney.id]);

  // Sync Map Viewport with dynamic Journey Selection Changes
  useEffect(() => {
    if (prevJourneyIdRef.current === null) {
      prevJourneyIdRef.current = activeJourney.id;
      return;
    }
    if (prevJourneyIdRef.current === activeJourney.id) {
      return;
    }
    prevJourneyIdRef.current = activeJourney.id;

    const map = getReadyMap();
    if (!map) return;

    map.stop();
    map.flyTo(activeJourney.mapCenter, activeJourney.mapZoom, {
      animate: true,
      duration: 1.8
    });
  }, [activeJourney.id, activeJourney.mapCenter, activeJourney.mapZoom]);

  const escapeHtml = (text: string): string => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };

  // Load dynamic attribution metadata only when Esri satellite flag is explicitly enabled
  useEffect(() => {
    if (!ESRI_SATELLITE_ENABLED || mapTheme !== 'satellite') return;
    if (typeof fetch === 'undefined') return;

    const controller = new AbortController();
    fetch('https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer?f=json', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { copyrightText?: unknown } | null) => {
        if (data && typeof data.copyrightText === 'string' && data.copyrightText.trim()) {
          setEsriAttribution(`Tiles &copy; Esri &mdash; ${escapeHtml(data.copyrightText.trim())}`);
        }
      })
      .catch(() => {
        // Zachowaj minimalną atrybucję Esri w razie braku metadanych online
      });

    return () => controller.abort();
  }, [mapTheme]);

  // Handle Tile Theme & tile error reporting
  useEffect(() => {
    const map = getReadyMap();
    if (!map) return;

    setTileLoadError(false);

    if (tileLayerRef.current) {
      try {
        tileLayerRef.current.off();
        map.removeLayer(tileLayerRef.current);
      } catch {
        // ignore
      }
      tileLayerRef.current = null;
    }

    const useSatellite = mapTheme === 'satellite' && ESRI_SATELLITE_ENABLED;

    let url = '';
    let attribution = '';

    if (useSatellite) {
      // Warstwa satelitarna Esri World Imagery aktywowana wyłącznie jawną flagą (bez cache offline)
      url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      attribution = esriAttribution;
    } else {
      url = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
      attribution =
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors (ODbL)';
    }

    const tileLayer = L.tileLayer(url, {
      attribution,
      crossOrigin: '',
      subdomains: [],
    });

    const handleTileError = () => {
      setTileLoadError(true);
    };
    const handleTileLoad = () => {
      setTileLoadError(false);
    };

    tileLayer.on('tileerror', handleTileError);
    tileLayer.on('tileload', handleTileLoad);
    tileLayer.addTo(map);
    tileLayerRef.current = tileLayer;

    return () => {
      tileLayer.off('tileerror', handleTileError);
      tileLayer.off('tileload', handleTileLoad);
      if (getReadyMap() === map) {
        try {
          map.removeLayer(tileLayer);
        } catch {
          // ignore
        }
      }
      if (tileLayerRef.current === tileLayer) {
        tileLayerRef.current = null;
      }
    };
  }, [mapTheme, esriAttribution]);

  const sanitizeMarkerBgClass = (rawClass?: string): string => {
    if (!rawClass) return 'bg-[#8a8a70]';
    const trimmed = rawClass.trim();
    if (/^bg-\[#[0-9a-fA-F]{6}\]$/.test(trimmed) || /^bg-[a-z]+-\d{2,3}$/.test(trimmed)) {
      return trimmed;
    }
    return 'bg-[#8a8a70]';
  };

  // Build Marker Helper safely with DOM elements (no HTML string interpolation)
  const createCustomDivIcon = (event: JourneyEvent, isActive: boolean) => {
    const periodConfig = activeJourney.periods[event.period];
    const safeMarkerBg = sanitizeMarkerBgClass(periodConfig?.markerBg);

    let accentColor = 'amber';
    if (event.period === 'galilea' || event.period === 'efez' || event.period === 'cypr' || event.period === 'egipt' || event.period === 'exodus1' || event.period === 'publiczna' || event.period === 'znaki_galilea' || event.period === 'poczatek_nazaret' || event.period === 'powrot_nazaret' || event.period === 'obca_dominacja' || event.period === 'bliski_wschod_azja' || event.period === 'afryka_rzym' || event.period === 'peter_galilee' || event.period === 'peter_missionary') {
      accentColor = 'sky';
    } else if (event.period === 'podroz' || event.period === 'grecja' || event.period === 'powrot' || event.period === 'pizydia' || event.period === 'probawiary' || event.period === 'exodus3' || event.period === 'dziecinstwo' || event.period === 'pawel_europa' || event.period === 'znaki_judea' || event.period === 'narodzenie' || event.period === 'egipt_schronienie' || event.period === 'ostatnie_wzmianki' || event.period === 'podbog_kanaanu' || event.period === 'rozpad_upadek' || event.period === 'wschod_indie' || event.period === 'zachod_europa' || event.period === 'peter_judea' || event.period === 'peter_rome') {
      accentColor = 'rose';
    }

    const pulseClass = isActive ? `marker-pulse marker-pulse-${accentColor}` : '';
    const sizeStyle = isActive
      ? 'w-10 h-10 flex items-center justify-center'
      : 'w-7 h-7 flex items-center justify-center';

    const iconStyle = isActive
      ? `${safeMarkerBg} text-white shadow-xl ring-4 ring-offset-2 ring-[#e5e5d1] scale-110 font-bold text-sm`
      : `${safeMarkerBg} text-white shadow-md ring-2 ring-white hover:scale-110 font-semibold text-xs transition-all`;

    const wrapper = document.createElement('div');
    wrapper.className = `relative ${sizeStyle} flex items-center justify-center`;

    const pulseEl = document.createElement('span');
    pulseEl.className = `${pulseClass} absolute inset-0 rounded-full`.trim();

    const badgeEl = document.createElement('span');
    badgeEl.className = `relative flex items-center justify-center rounded-full text-white shadow-md ${iconStyle} w-full h-full`;
    badgeEl.textContent = String(event.id);

    wrapper.appendChild(pulseEl);
    wrapper.appendChild(badgeEl);

    return L.divIcon({
      html: wrapper,
      className: 'custom-leaflet-marker-wrapper',
      iconSize: isActive ? [40, 40] : [28, 28],
      iconAnchor: isActive ? [20, 20] : [14, 14],
    });
  };

  const applyMarkerAccessibility = (marker: L.Marker, event: JourneyEvent) => {
    const el = marker.getElement();
    if (el) {
      el.setAttribute('aria-label', `Stacja ${event.id}: ${event.name} (${event.locationName})`);
    }
  };

  // Create Markers when events or journey changes
  useEffect(() => {
    const map = getReadyMap();
    if (!map) return;

    // Safely remove existing markers
    Object.values(markersRef.current).forEach(m => {
      try {
        m.off('click');
        m.closeTooltip();
        m.unbindTooltip();
        m.remove();
      } catch {
        // ignore
      }
    });
    markersRef.current = {};

    events.forEach(event => {
      const isSelected = event.id === activeEventId;
      const marker = L.marker([event.lat, event.lng], {
        icon: createCustomDivIcon(event, isSelected),
        zIndexOffset: isSelected ? 1000 : 0,
        alt: `Stacja ${event.id}: ${event.name}`,
      });

      marker.addTo(map);
      applyMarkerAccessibility(marker, event);

      // Bind descriptive popup/tooltip using safe DOM element
      const tooltipContainer = document.createElement('div');
      tooltipContainer.className = 'px-2 py-1 text-xs';

      const titleEl = document.createElement('div');
      titleEl.className = 'font-bold text-slate-800 text-center font-serif';
      titleEl.textContent = event.name;

      const locEl = document.createElement('div');
      locEl.className = 'text-xs text-[#6b6b52] font-semibold text-center mt-0.5';
      locEl.textContent = event.locationName;

      tooltipContainer.appendChild(titleEl);
      tooltipContainer.appendChild(locEl);

      marker.bindTooltip(tooltipContainer, {
        direction: 'top',
        offset: [0, -10],
        opacity: 0.95,
        className: 'rounded-md shadow border border-slate-200'
      });

      marker.on('click', () => {
        onSelectEventRef.current(event.id);
      });

      markersRef.current[event.id] = marker;
    });

    return () => {
      Object.values(markersRef.current).forEach(m => {
        try {
          m.off('click');
          m.closeTooltip();
          m.unbindTooltip();
          m.remove();
        } catch {
          // ignore
        }
      });
      markersRef.current = {};
    };
  }, [events, activeJourney.id]);

  // Dynamically update marker visual states on activeEventId change without recreating layers
  useEffect(() => {
    events.forEach(event => {
      const marker = markersRef.current[event.id];
      if (marker) {
        const isSelected = event.id === activeEventId;
        marker.setIcon(createCustomDivIcon(event, isSelected));
        marker.setZIndexOffset(isSelected ? 1000 : 0);
        applyMarkerAccessibility(marker, event);
      }
    });
  }, [activeEventId, events, activeJourney.periods]);

  // Render Chronological Route Polyline
  useEffect(() => {
    const map = getReadyMap();
    if (!map) return;

    // Clean up old polylines
    if (polylineBackgroundRef.current) {
      try {
        map.removeLayer(polylineBackgroundRef.current);
      } catch {
        // ignore
      }
      polylineBackgroundRef.current = null;
    }
    if (polylineActiveRef.current) {
      try {
        map.removeLayer(polylineActiveRef.current);
      } catch {
        // ignore
      }
      polylineActiveRef.current = null;
    }

    if (events.length === 0) return;

    // Global background dashed route (all points in sequential timeline order)
    if (showFullRoute) {
      const bgCoords: L.LatLngExpression[] = events.map(e => [e.lat, e.lng]);
      const polylineBackground = L.polyline(bgCoords, {
        color: mapTheme === 'satellite' ? '#dfd5be' : '#b2a488', // soft brown/cream
        weight: 3.5,
        dashArray: '10, 10',
        opacity: 0.75,
        interactive: false
      }).addTo(map);

      polylineBackgroundRef.current = polylineBackground;
    }

    // Active path (connecting points up to the selected step)
    if (activeEventId !== null) {
      const activeIndex = events.findIndex(e => e.id === activeEventId);
      if (activeIndex >= 0) {
        // Connect coordinates from the start to the active step
        const activeEventsList = events.slice(0, activeIndex + 1);

        if (activeEventsList.length >= 2) {
          const activeCoords: L.LatLngExpression[] = activeEventsList.map(e => [e.lat, e.lng]);

          let color = '#5a5a40'; // Default sage
          const lastEvent = activeEventsList[activeEventsList.length - 1];

          if (lastEvent.period === 'poczatki' || lastEvent.period === 'azja' || lastEvent.period === 'pizydia' || lastEvent.period === 'wezwanie') {
            color = '#8a8a70';
          } else if (lastEvent.period === 'galilea' || lastEvent.period === 'cypr' || lastEvent.period === 'efez' || lastEvent.period === 'egipt' || lastEvent.period === 'exodus1') {
            color = '#a64d32'; // terracotta
          } else if (lastEvent.period === 'podroz' || lastEvent.period === 'grecja' || lastEvent.period === 'powrot' || lastEvent.period === 'probawiary' || lastEvent.period === 'exodus3') {
            color = '#5a5a40'; // sage
          }

          const polylineActive = L.polyline(activeCoords, {
            color: color,
            weight: 4.5,
            opacity: 0.9,
            interactive: false
          }).addTo(map);

          polylineActiveRef.current = polylineActive;
        }
      }
    }

    return () => {
      const activeMap = getReadyMap();
      if (activeMap) {
        if (polylineBackgroundRef.current) {
          try {
            activeMap.removeLayer(polylineBackgroundRef.current);
          } catch {
            // ignore
          }
          polylineBackgroundRef.current = null;
        }
        if (polylineActiveRef.current) {
          try {
            activeMap.removeLayer(polylineActiveRef.current);
          } catch {
            // ignore
          }
          polylineActiveRef.current = null;
        }
      }
    };
  }, [events, activeEventId, showFullRoute, mapTheme]);

  // Zoom/Center to Active Event
  useEffect(() => {
    const map = getReadyMap();
    if (!map || activeEventId === null) return;

    const activeEvent = events.find(e => e.id === activeEventId);
    if (activeEvent) {
      const targetZoom = (activeJourney.id === 'abraham' || activeJourney.id === 'exodus') ? 7.8 : 9.8;
      map.stop();
      map.flyTo([activeEvent.lat, activeEvent.lng], targetZoom, {
        animate: true,
        duration: 1.5,
      });
    }
  }, [activeEventId, events, activeJourney.id]);

  // Reset View to fit all bounds
  const handleResetView = () => {
    const map = getReadyMap();
    if (!map || events.length === 0) return;

    const bounds = L.latLngBounds(events.map(e => [e.lat, e.lng]));
    map.stop();
    map.flyToBounds(bounds, {
      padding: [40, 40],
      duration: 1.5
    });
  };

  const handleZoomIn = () => {
    const map = getReadyMap();
    if (!map) return;
    map.zoomIn();
  };

  const handleZoomOut = () => {
    const map = getReadyMap();
    if (!map) return;
    map.zoomOut();
  };

  const handleRetryTiles = () => {
    setTileLoadError(false);
    tileLayerRef.current?.redraw();
  };

  return (
    <div className="relative w-full h-full flex flex-col rounded-xl overflow-hidden border border-parchment-300 shadow-inner bg-parchment-200">

      {/* Map Division */}
      <div ref={mapDivRef} className="w-full h-full z-10" id="gospel-leaflet-map-element" />

      {/* Tile Load Error Notice */}
      {tileLoadError && (
        <div
          role="status"
          id="map-tile-error-banner"
          className="absolute bottom-4 right-4 z-20 max-w-xs bg-[#fdfbf7]/95 backdrop-blur-xs border border-[#a64d32]/40 rounded-lg shadow-lg p-2.5 text-xs text-[#2a2a1e] flex items-start gap-2"
        >
          <AlertTriangle className="w-4 h-4 text-[#a64d32] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 space-y-1">
            <p className="font-semibold text-[#2a2a1e] leading-snug">
              Nie udało się pobrać części kafelków mapy
            </p>
            <p className="text-[11px] text-[#5a5a40] leading-snug">
              {ESRI_SATELLITE_ENABLED && mapTheme === 'satellite'
                ? 'Widok satelitarny wymaga połączenia z internetem. Możesz przełączyć się na warstwę „Karta” lub ponowić.'
                : 'Offline widoczne są wyłącznie wcześniej zapisane fragmenty mapy.'}
            </p>
            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={handleRetryTiles}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#a64d32] hover:text-[#2a2a1e] cursor-pointer"
              >
                <RotateCw className="w-3 h-3" aria-hidden="true" />
                <span>Ponów</span>
              </button>
              {ESRI_SATELLITE_ENABLED && mapTheme === 'satellite' && (
                <button
                  type="button"
                  onClick={() => setMapTheme('standard')}
                  className="text-[11px] font-bold text-[#5a5a40] hover:text-[#2a2a1e] underline cursor-pointer"
                >
                  Przełącz na Kartę
                </button>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTileLoadError(false)}
            aria-label="Zamknij komunikat o kafelkach mapy"
            className="p-0.5 rounded text-[#6b6b52] hover:text-[#2a2a1e] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Manual Zoom Controls in top-right corner */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5 shadow-md">
        <button
          type="button"
          onClick={handleZoomIn}
          className="w-10 h-10 rounded-lg bg-parchment-50 border border-parchment-300 text-parchment-900 font-bold flex items-center justify-center hover:bg-parchment-100 transition-colors cursor-pointer select-none text-xl"
          title="Przybliż"
          aria-label="Przybliż mapę"
        >
          +
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          className="w-10 h-10 rounded-lg bg-parchment-50 border border-[#e5e5d1] text-parchment-900 font-bold flex items-center justify-center hover:bg-parchment-100 transition-colors cursor-pointer select-none text-xl"
          title="Oddal"
          aria-label="Oddal mapę"
        >
          −
        </button>
        <button
          type="button"
          onClick={handleResetView}
          className="w-10 h-10 rounded-lg bg-parchment-50 border border-[#e5e5d1] text-parchment-900 flex items-center justify-center hover:bg-parchment-100 transition-colors cursor-pointer"
          title="Zresetuj widok na całą trasę"
          aria-label="Zresetuj widok na całą trasę"
        >
          <Compass className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Floating Theme Switcher Overlay in top-left */}
      <div className="absolute top-4 left-4 z-20 flex flex-col items-start gap-1.5 max-w-xs">
        <div className="flex items-center gap-1.5 p-1 bg-parchment-50/90 backdrop-blur-xs border border-parchment-300 rounded-lg shadow-md">
          <button
            type="button"
            onClick={() => {
              setMapTheme('standard');
            }}
            aria-pressed={mapTheme === 'standard' || !ESRI_SATELLITE_ENABLED}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              mapTheme === 'standard' || !ESRI_SATELLITE_ENABLED
                ? 'bg-[#5a5a40] text-white shadow-sm'
                : 'text-parchment-900/80 hover:text-parchment-900 hover:bg-parchment-200/50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            Karta
          </button>
          {ESRI_SATELLITE_ENABLED && (
            <button
              type="button"
              onClick={() => {
                setMapTheme('satellite');
              }}
              aria-pressed={mapTheme === 'satellite'}
              title="Widok satelitarny (online)"
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                mapTheme === 'satellite'
                  ? 'bg-[#5a5a40] text-white shadow-sm'
                  : 'text-parchment-900/80 hover:text-parchment-900 hover:bg-parchment-200/50'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full border border-current bg-amber-500/10" aria-hidden="true" />
              <span>Teren / Satelita</span>
            </button>
          )}
        </div>
      </div>

      {/* Dynamic Map Legend in bottom-left */}
      <div className="absolute bottom-4 left-4 z-20 hidden md:flex flex-col gap-2 p-3 bg-parchment-50/95 backdrop-blur-xs border border-parchment-300 rounded-lg shadow-md text-xs text-parchment-900 min-w-44">
        <h4 className="font-serif font-bold tracking-wide uppercase text-xs text-[#6b6b52] border-b border-parchment-200 pb-1 mb-1">
          Etapy Podróży
        </h4>
        {Object.values(activeJourney.periods).map((p: JourneyPeriod) => {
          let dotColor = 'bg-[#6b6b52]';
          if (p.id === 'galilea' || p.id === 'cypr' || p.id === 'efez') {
            dotColor = 'bg-[#a64d32]';
          } else if (p.id === 'podroz' || p.id === 'grecja' || p.id === 'powrot' || p.id === 'pizydia') {
            dotColor = 'bg-[#5a5a40]';
          }

          return (
            <div key={p.id} className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${dotColor} ring-2 ring-white shadow-xs shrink-0`}></span>
              <span className="text-[#3c3c3c] font-sans text-xs leading-tight">{p.label}</span>
            </div>
          );
        })}
      </div>

    </div>
  );
}
