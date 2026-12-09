# Publikacja na GitHub Pages (GitHub Actions)

Projekt jest gotowy do automatycznego wdrażania jako statyczna aplikacja SPA + PWA za pomocą workflow **`.github/workflows/deploy.yml`**.

## Wymagana konfiguracja w repozytorium GitHub

1. Wypchnij kod na gałąź `main` (lub `master`) swojego repozytorium GitHub.
2. Na GitHubie przejdź do **Settings → Pages**.
3. W sekcji **Build and deployment → Source** wybierz **GitHub Actions**.
4. Workflow uruchomi się automatycznie po każdym `push` na `main`/`master` (możesz go też uruchomić ręcznie w zakładce **Actions → Publikacja na GitHub Pages → Run workflow**).

## Ścieżka bazowa (`VITE_BASE_URL`) i PWA

- Workflow pobiera ścieżkę bazową automatycznie z `actions/configure-pages@v5`, dzięki czemu:
  - dla repozytorium projektowego (`https://<użytkownik>.github.io/<repo>/`) `VITE_BASE_URL` przyjmuje `/<repo>/`,
  - dla domeny głównej (`<użytkownik>.github.io` lub własna domena CNAME) `VITE_BASE_URL` przyjmuje `/`.
- Własną ścieżkę można nadpisać w **Settings → Secrets and variables → Actions → Variables** przez zmienną `VITE_BASE_URL`.
- Plik `public/.nojekyll` wyłącza przetwarzanie Jekylla.

## Nagłówki HTTP na GitHub Pages

GitHub Pages nie pozwala na definiowanie niestandardowych nagłówków odpowiedzi HTTP (takich jak `frame-ancestors`). Z tego powodu polityka `Content-Security-Policy` oraz `Referrer-Policy` są osadzone w `<meta>` w pliku `index.html` i działają bezpośrednio po publikacji na GitHub Pages.
