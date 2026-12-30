# Plan wdrożenia

Krok jest ukończony, gdy przechodzą testy jego modułu, `npm run lint` i `npm run typecheck`.

| # | Krok | Wynik | Sprawdzenie |
|---|---|---|---|
| 1 | Fundament | konfiguracja, dokumenty, granice modułów | `npm run lint` |
| 2 | Modele i tekst | `src/types`, `services/text` | `npm run test:text` |
| 3 | Treści | `src/data` | `npm run test:data` |
| 4 | Zapis i postępy | `services/storage`, `services/progress` | `npm run test:storage`, `test:progress` |
| 5 | Audio | `services/speech` | `npm run test:speech` |
| 6 | Silnik ćwiczeń | `services/exercises` | `npm run test:exercises` |
| 7 | Wygląd bazowy | motywy, kot, profile, ekran główny | `npm run test:ui` |
| 8 | Poziomy 1 i 2 | wybór odpowiedzi, układanie wyrazów | `npm run test:ui` |
| 9 | Poziomy 3 i 4 | wyrazy, zdania, rozsypanka | `npm run test:ui` |
| 10 | Naklejki i Ustawienia | kolekcja, trudne sylaby, zaślepka eksportu | `npm run test:ui` |
| 11 | PWA i kontrola | ikony, manifest, przegląd w przeglądarce | `npm run build`, lista w `TESTING.md` |
| 12 | Publikacja | GitHub Actions, Pages | działający adres strony |

## Status

Ukończone: 1–12. Do sprawdzenia przez człowieka: brzmienie lektora i przeciąganie na prawdziwym tablecie.

## Później

- Nagrania głosek (`docs/CONTENT_GUIDE.md`).
- Eksport i import postępów (`docs/ARCHITECTURE.md`).
