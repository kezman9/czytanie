# Architektura

React, Vite, TypeScript, Tailwind CSS. Statyczna PWA na GitHub Pages.

## Moduły i dozwolone zależności

```
types  <-  data
types  <-  services/text  <-  services/exercises
types  <-  services/progress | storage | speech
services + data  <-  hooks  <-  components  <-  App.tsx
```

| Moduł | Odpowiedzialność |
|---|---|
| `types` | modele i kontrakty, bez logiki |
| `data` | litery, sylaby, słowa, zdania, naklejki, ćwiczenia, wymowa, lista nagrań |
| `services/text` | głoski, dwuznaki, walidacja sylab, wielkość liter |
| `services/exercises` | tworzenie rund, sprawdzanie układania, podpowiedzi |
| `services/progress` | gwiazdki, naklejki, trudne elementy, polecany krok |
| `services/storage` | odczyt, walidacja, migracja i zapis `localStorage` |
| `services/speech` | wybór głosu, synteza, nagrania, anulowanie |
| `hooks` | jedyne miejsce łączące serwisy i dane z Reactem |
| `components` | wygląd i ekrany; bez importu serwisów i danych |

Reguły są zapisane w `eslint.config.js`, więc `npm run lint` wykrywa ich naruszenie.

## Przepływ danych

1. `AppProvider` wczytuje `AppData` przez `services/storage`.
2. Ekran wywołuje akcję z hooka, np. `finishRound`.
3. Hook używa czystej funkcji z `services/progress` i dostaje nowy stan.
4. Zmiana stanu zapisuje się w `localStorage`. Błąd zapisu nie przerywa zabawy.

## Kontrakty

- **Losowość:** funkcje `exercises` przyjmują `Rng = () => number`. W testach podaj stały generator.
- **Mowa:** `createSpeechPlayer(deps)` dostaje `synth`, `createUtterance` i `playFile`. Nowa wypowiedź zawsze anuluje poprzednią.
- **Głos:** gdy lista głosów jest znana i nie ma polskiego, aplikacja nie czyta obcym głosem, tylko pokazuje tekst w dymku.
- **Zapis:** `parseAppData(unknown)` nigdy nie rzuca wyjątku. Uszkodzone pole dostaje wartość domyślną, a reszta danych zostaje.
- **Zdania:** `words` zawiera formy słownikowe (wielka litera tylko w imionach). Wielką literę na początku i kropkę dodaje `sentenceText`.

## Ścieżka bazowa i nawigacja

`base` to `./` albo wartość `BASE_PATH`. Ekrany są pod adresem `#/...`, dlatego odświeżenie działa pod `/<repo>/`.

## Przyszły eksport postępów

`AppData` jest pełnym, wersjonowanym zapisem. Eksport to serializacja wyniku `repository.load()`, a import to `parseAppData`. Miejsce w interfejsie: `SettingsScreen.tsx`, komentarz `EKSPORT`.
