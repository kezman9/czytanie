# Instrukcja dla agentów

„Czytanie z kotem” to polska aplikacja PWA do nauki czytania dla sześciolatka. Bez backendu, reklam i analityki.

## Przeczytaj przed zmianą

| Zmieniasz | Przeczytaj |
|---|---|
| zachowanie, teksty dla dziecka | `docs/PRODUCT.md` |
| kod w `src/services`, `src/hooks`, `src/types` | `docs/ARCHITECTURE.md` |
| słowa, zdania, wymowę, nagrania | `docs/CONTENT_GUIDE.md` |
| wygląd | `docs/DESIGN.md` |
| testy | `docs/TESTING.md` |

Stan prac: `docs/IMPLEMENTATION_PLAN.md`.

## Zasady

1. Pracuj w jednym module naraz i uruchamiaj tylko jego testy (`npm run test:<moduł>`).
2. Przed commitem uruchom `npm run lint`, `npm test` i `npm run build`.
3. Granic modułów pilnuje `eslint.config.js`. Nie wyłączaj reguły, tylko przenieś kod.
4. Serwisy są czyste: bez Reacta i bez importu `src/data`. Losowość, czas, `Storage` i synteza mowy są przekazywane jako argumenty.
5. Zmiana kształtu zapisu wymaga podniesienia `SCHEMA_VERSION`, migracji i testu w `services/storage`.
6. Dziecko nigdy nie widzi liczby błędów, czerwonego krzyżyka ani odliczania czasu.
7. Cel dotykowy ma co najmniej 56 px. Każda animacja respektuje `prefers-reduced-motion`.
8. Nazwy w kodzie są po angielsku, teksty interfejsu po polsku.
9. `.env` zawiera token. Nie wypisuj go, nie commituj i nie używaj w kodzie aplikacji.
10. Domek na ekranie startowym prowadzi do Polany (https://kezman9.github.io/), wspólnej strony z grami. Zostaw go tam i nie dodawaj w trakcie gry.

## Komendy

```
npm run dev          serwer deweloperski
npm test             wszystkie testy
npm run test:data    testy jednego modułu (też: text, exercises, progress, storage, speech, ui)
npm run lint         jakość kodu i granice modułów
npm run build        typy i produkcja
npm run icons        generowanie ikon PNG z SVG
```
