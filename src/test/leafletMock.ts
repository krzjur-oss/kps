export interface MockTileLayerRecord {
  url: string;
  options: Record<string, unknown>;
  handlers: Record<string, Array<(...args: unknown[]) => void>>;
  redrawCount: number;
  removed: boolean;
  emit: (event: string) => void;
}

export interface MockMarkerRecord {
  latlng: [number, number];
  options: Record<string, unknown>;
  element: HTMLButtonElement;
  tooltipContent: HTMLElement | string | null;
  handlers: Record<string, Array<(...args: unknown[]) => void>>;
  zIndexOffset: number;
  removed: boolean;
  triggerClick: () => void;
}

export interface MockMapRecord {
  container: HTMLElement;
  options: Record<string, unknown>;
  flyToCalls: Array<{ center: [number, number]; zoom: number }>;
  flyToBoundsCalls: number;
  zoomInCalls: number;
  zoomOutCalls: number;
  invalidateSizeCalls: number;
  stopCalls: number;
  removeCalls: number;
  markers: MockMarkerRecord[];
  tileLayers: MockTileLayerRecord[];
  polylines: Array<{ coords: unknown; options: Record<string, unknown>; removed: boolean }>;
}

export function createLeafletMockRegistry() {
  const maps: MockMapRecord[] = [];
  let activeMap: MockMapRecord | null = null;

  const LMock = {
    map(container: HTMLElement, options: Record<string, unknown> = {}) {
      const record: MockMapRecord = {
        container,
        options,
        flyToCalls: [],
        flyToBoundsCalls: 0,
        zoomInCalls: 0,
        zoomOutCalls: 0,
        invalidateSizeCalls: 0,
        stopCalls: 0,
        removeCalls: 0,
        markers: [],
        tileLayers: [],
        polylines: [],
      };
      maps.push(record);
      activeMap = record;

      const mapApi = {
        getContainer: () => container,
        whenReady: (cb: () => void) => {
          cb();
          return mapApi;
        },
        invalidateSize: () => {
          record.invalidateSizeCalls += 1;
          return mapApi;
        },
        stop: () => {
          record.stopCalls += 1;
          return mapApi;
        },
        remove: () => {
          record.removeCalls += 1;
          container.querySelectorAll('[data-mock-leaflet-marker="true"]').forEach((el) => el.remove());
          if (activeMap === record) {
            activeMap = null;
          }
        },
        flyTo: (center: [number, number], zoom: number) => {
          record.flyToCalls.push({ center, zoom });
          return mapApi;
        },
        flyToBounds: () => {
          record.flyToBoundsCalls += 1;
          return mapApi;
        },
        zoomIn: () => {
          record.zoomInCalls += 1;
          return mapApi;
        },
        zoomOut: () => {
          record.zoomOutCalls += 1;
          return mapApi;
        },
        removeLayer: (layer: { _markRemoved?: () => void }) => {
          layer?._markRemoved?.();
          return mapApi;
        },
      };

      return mapApi;
    },
    control: {
      scale: () => ({
        addTo: () => ({}),
      }),
    },
    divIcon: (opts: Record<string, unknown>) => opts,
    latLngBounds: (coords: unknown) => coords,
    tileLayer: (url: string, options: Record<string, unknown> = {}) => {
      const layerRec: MockTileLayerRecord = {
        url,
        options,
        handlers: {},
        redrawCount: 0,
        removed: false,
        emit(event: string) {
          (this.handlers[event] || []).forEach((fn) => fn());
        },
      };

      const layerApi = {
        on(event: string, fn: (...args: unknown[]) => void) {
          layerRec.handlers[event] = layerRec.handlers[event] || [];
          layerRec.handlers[event].push(fn);
          return layerApi;
        },
        off(event?: string, fn?: (...args: unknown[]) => void) {
          if (!event) {
            layerRec.handlers = {};
          } else if (!fn) {
            delete layerRec.handlers[event];
          } else if (layerRec.handlers[event]) {
            layerRec.handlers[event] = layerRec.handlers[event].filter((h) => h !== fn);
          }
          return layerApi;
        },
        addTo() {
          activeMap?.tileLayers.push(layerRec);
          return layerApi;
        },
        redraw() {
          layerRec.redrawCount += 1;
          return layerApi;
        },
        _markRemoved() {
          layerRec.removed = true;
        },
      };

      return layerApi;
    },
    marker: (latlng: [number, number], options: Record<string, unknown> = {}) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.setAttribute('data-mock-leaflet-marker', 'true');

      const renderIconContent = (opts: Record<string, unknown>) => {
        el.innerHTML = '';
        const iconObj = opts?.icon as { html?: unknown } | undefined;
        if (iconObj?.html instanceof HTMLElement) {
          el.appendChild(iconObj.html);
        } else if (typeof iconObj?.html === 'string') {
          el.innerHTML = iconObj.html;
        }
      };
      renderIconContent(options);

      const markerRec: MockMarkerRecord = {
        latlng,
        options,
        element: el,
        tooltipContent: null,
        handlers: {},
        zIndexOffset: Number(options.zIndexOffset || 0),
        removed: false,
        triggerClick() {
          (this.handlers.click || []).forEach((fn) => fn());
        },
      };

      el.addEventListener('click', () => {
        markerRec.triggerClick();
      });

      const markerApi = {
        addTo(targetMap: { getContainer?: () => HTMLElement }) {
          activeMap?.markers.push(markerRec);
          targetMap?.getContainer?.()?.appendChild(el);
          return markerApi;
        },
        getElement: () => el,
        bindTooltip: (content: HTMLElement | string) => {
          markerRec.tooltipContent = content;
          return markerApi;
        },
        closeTooltip: () => markerApi,
        unbindTooltip: () => {
          markerRec.tooltipContent = null;
          return markerApi;
        },
        setIcon: (nextIcon: Record<string, unknown>) => {
          markerRec.options = { ...markerRec.options, icon: nextIcon };
          renderIconContent(markerRec.options);
          return markerApi;
        },
        setZIndexOffset: (offset: number) => {
          markerRec.zIndexOffset = offset;
          return markerApi;
        },
        on(event: string, fn: (...args: unknown[]) => void) {
          markerRec.handlers[event] = markerRec.handlers[event] || [];
          markerRec.handlers[event].push(fn);
          return markerApi;
        },
        off(event?: string) {
          if (!event) {
            markerRec.handlers = {};
          } else {
            delete markerRec.handlers[event];
          }
          return markerApi;
        },
        remove: () => {
          markerRec.removed = true;
          el.remove();
        },
      };

      return markerApi;
    },
    polyline: (coords: unknown, options: Record<string, unknown> = {}) => {
      const polyRec = { coords, options, removed: false };
      return {
        addTo() {
          activeMap?.polylines.push(polyRec);
          return this;
        },
        _markRemoved() {
          polyRec.removed = true;
        },
      };
    },
  };

  return {
    LMock,
    getMaps: () => maps,
    getCurrentMap: () => activeMap,
    reset: () => {
      maps.length = 0;
      activeMap = null;
    },
  };
}
