# Testowanie

Testy leżą obok kodu jako `*.test.ts(x)`. Uruchamiaj tylko zmieniany moduł.

| Moduł | Komenda | Co sprawdza |
|---|---|---|
| dane | `npm run test:data` | liczebność, sylaby, dwuznaki, unikalność |
| tekst | `npm run test:text` | głoski, sylaby, wielkość liter |
| ćwiczenia | `npm run test:exercises` | rundy, rozsypanka, podpowiedzi |
| postępy | `npm run test:progress` | gwiazdki, naklejki, trudne elementy |
| zapis | `npm run test:storage` | uszkodzone dane, brak miejsca |
| mowa | `npm run test:speech` | wybór głosu, anulowanie, nagrania |
| interfejs | `npm run test:ui` | przejście całych rund w jsdom |

Serwisy testuj bez jsdom i bez mocków modułów: wstrzyknij zależność. Testy interfejsu mają nagłówek `// @vitest-environment jsdom`.

## Kontrola ręczna

Tablet 800×1280 i 1280×800, telefon 360×740, oba motywy. Na prawdziwym tablecie: głos polski, przeciąganie palcem, instalacja PWA.
