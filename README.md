# Czytanie z kotem

Spokojna aplikacja PWA do nauki czytania po polsku dla dziecka około 6 lat: litery, sylaby, wyrazy i krótkie zdania. Bez reklam, kont i zbierania danych.

**Strona:** https://kezman9.github.io/czytanie/

## Uruchomienie lokalne

Potrzebny jest Node.js 22.12 lub nowszy.

```
npm install
npm run dev
```

Podgląd wersji produkcyjnej: `npm run build`, potem `npm run preview`.

## Publikacja na GitHub Pages

1. W repozytorium otwórz **Settings → Pages**.
2. W polu **Source** wybierz **GitHub Actions**.
3. Wypchnij zmiany do gałęzi `main`. Workflow `deploy.yml` uruchomi testy, zbuduje aplikację i ją opublikuje.

Ścieżka bazowa pochodzi z nazwy repozytorium, więc po jego zmianie nie trzeba edytować kodu.

## Instalacja na tablecie z Androidem

1. Otwórz stronę w Chrome i wybierz **Dodaj do ekranu głównego**.
2. Wejdź w **Ustawienia → Lektor** w aplikacji i naciśnij **Wypróbuj głos**.
3. Jeśli brakuje polskiego głosu, wyszukaj w ustawieniach Androida „zamiana tekstu na mowę” i pobierz język polski.

Pojedyncze głoski z syntezatora są przybliżone. Możesz dodać własne nagrania: [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).

## Dla rozwijających

Zacznij od [AGENTS.md](AGENTS.md) i [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
