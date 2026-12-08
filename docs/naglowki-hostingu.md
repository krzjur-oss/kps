# Zalecane nagłówki HTTP dla hostingu produkcyjnego

Aplikacja **„Krainy Pisma Świętego”** jest w pełni statycznym SPA + PWA (pliki w `dist/`). Ze względu na ograniczenia tagu `<meta http-equiv="Content-Security-Policy">` (m.in. brak obsługi dyrektywy `frame-ancestors`), zaleca się skonfigurowanie poniższych nagłówków HTTP bezpośrednio na serwerze WWW lub CDN (Nginx, Cloudflare Pages, Netlify, Vercel, GitHub Pages / proxy).

## 1. Nagłówki bezpieczeństwa

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.tile.openstreetmap.org https://server.arcgisonline.com; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

> **Uwaga dotycząca `Referrer-Policy`:** Nie należy ustawiać `no-referrer`, ponieważ serwery kafli OpenStreetMap wymagają poprawnego nagłówka `Referer` (`strict-origin-when-cross-origin`).
>
> **Uwaga dotycząca `frame-ancestors`:** Jeśli aplikacja ma być osadzana w `<iframe>` na własnej domenie (np. stronie parafii lub szkoły), zamień `frame-ancestors 'none'` na `frame-ancestors 'self' https://twoja-domena.pl`.

## 2. Podścieżka vs domena główna (`VITE_BASE_URL`)

Konfiguracja Vite (`vite.config.ts`) wyznacza `base`, `manifest.start_url` oraz `manifest.scope` z jednej zmiennej środowiskowej `VITE_BASE_URL` (domyślnie `'./'`).

- Dla domeny głównej (np. `https://atlas.example.pl/`): `VITE_BASE_URL=/ npm run build`
- Dla podścieżki (np. `https://example.pl/kps/`): `VITE_BASE_URL=/kps/ npm run build`
- Tryb przenośny (względny): `npm run build` (`APP_BASE = './'`)
