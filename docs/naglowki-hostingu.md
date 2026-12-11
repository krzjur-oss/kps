# Zalecane nagłówki HTTP dla hostingu produkcyjnego

Aplikacja **„Krainy Pisma Świętego”** jest w pełni statycznym SPA + PWA (pliki w `dist/`). Ze względu na ograniczenia tagu `<meta http-equiv="Content-Security-Policy">` (przeglądarki ignorują m.in. dyrektywę `frame-ancestors` w `<meta>`), konfiguracja w `index.html` pełni wyłącznie funkcję zapasową (fallback), a docelowe nagłówki bezpieczeństwa należy ustawić po stronie serwera HTTP lub CDN (Nginx, Cloudflare Pages, Netlify, Vercel, reverse proxy).

## 1. Domyślne nagłówki bezpieczeństwa (Esri wyłączone)

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://tile.openstreetmap.org; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
```

### Warunkowe rozszerzenia

- **Warstwa satelitarna Esri (tylko przy `VITE_ENABLE_ESRI_SATELLITE=true` po potwierdzeniu licencji ArcGIS):**
  - Dodaj `https://server.arcgisonline.com` do `img-src`.
  - Dodaj `https://services.arcgisonline.com` do `connect-src` (dla dynamicznego odczytu pola `copyrightText`).
- **`Strict-Transport-Security` (HSTS):**
  - Włącz wyłącznie dla własnej domeny z poprawnym HTTPS i po weryfikacji wszystkich subdomen:
    `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- **`Referrer-Policy`:**
  - Nie wolno ustawiać `no-referrer`, ponieważ serwery kafli OpenStreetMap wymagają poprawnego nagłówka `Referer` (`strict-origin-when-cross-origin`).
- **`frame-ancestors`:**
  - Nie umieszczaj `frame-ancestors` w `<meta http-equiv="Content-Security-Policy">` — musi być wysyłane wyłącznie jako nagłówek odpowiedzi HTTP.
  - Jeśli aplikacja ma być świadomie osadzana w `<iframe>` na własnej domenie (np. stronie parafii lub szkoły), zamień `frame-ancestors 'none'` na `frame-ancestors 'self' https://twoja-domena.pl`.

## 2. Podścieżka vs domena główna (`VITE_BASE_URL`)

Konfiguracja Vite (`vite.config.ts`) wyznacza `base`, `manifest.start_url` oraz `manifest.scope` z jednej zmiennej środowiskowej `VITE_BASE_URL` (domyślnie `'./'`).

- Dla domeny głównej (np. `https://atlas.example.pl/`): `VITE_BASE_URL=/ npm run build`
- Dla podścieżki (np. `https://example.pl/kps/`): `VITE_BASE_URL=/kps/ npm run build`
- Tryb przenośny (względny): `npm run build` (`APP_BASE = './'`)
