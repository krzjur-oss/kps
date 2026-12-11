/**
 * Konfiguracja trybu zgodności licencyjnej dla treści i usług zewnętrznych.
 *
 * Dopóki właściciel projektu nie dostarczy udokumentowanej pisemnej zgody / licencji:
 * - Pełny tekst oraz dosłowne cytaty z Biblii Tysiąclecia (wyd. V, Pallottinum)
 *   są wyłączone z publicznej dystrybucji.
 * - Warstwa satelitarna Esri World Imagery jest domyślnie wyłączona
 *   (wymaga flagi VITE_ENABLE_ESRI_SATELLITE='true' po potwierdzeniu licencji ArcGIS).
 */
export const BT_FULL_TEXT_ENABLED = false;

export const BT_LICENSE_STATUS = 'zgoda niepotwierdzona' as const;

export const ESRI_SATELLITE_ENABLED =
  typeof import.meta !== 'undefined' &&
  typeof import.meta.env !== 'undefined' &&
  import.meta.env.VITE_ENABLE_ESRI_SATELLITE === 'true';

export const ESRI_LICENSE_STATUS = ESRI_SATELLITE_ENABLED
  ? ('aktywna za flagą konfiguracyjną — wymaga ważnej licencji ArcGIS' as const)
  : ('wyłączona domyślnie — brak potwierdzenia licencji ArcGIS w repozytorium' as const);
