# Treści

Po każdej zmianie uruchom `npm run test:data`.

## Słowa: `src/data/words.ts`

Wpis to `w('ma-li-na', '🍓')`. Myślnik dzieli sylaby. Lista, do której dodajesz słowo, wyznacza poziom:

- `open`: poziom 1, wszystkie sylaby kończą się samogłoską, bez dwuznaków
- `simple`: poziom 2, bez dwuznaków
- `digraphs`: poziom 3, co najmniej jeden dwuznak (`ch cz dz dź dż rz sz`)

Obrazek musi być jednoznaczny i niepowtarzalny. Używaj emoji z wersji 12 lub starszej, bo starsze tablety nie mają nowszych.

## Zdania: `src/data/sentences.ts`

Wpis to `s('lis jest w le-sie', '🦊🌲', 'w lesie jest lis')`.

- 3–5 słów, wielka litera tylko w imionach, bez kropki.
- Kolejne argumenty to inne sensowne szyki. Dopisz je, żeby dziecko nie dostało odmowy za poprawne zdanie.

## Wymowa: `src/data/pronunciation.ts`

Mapuje głoskę lub sylabę na tekst, który synteza czyta najbliżej prawdy.

## Nagrania

1. Nagraj krótki plik MP3, np. `public/nagrania/m.mp3`.
2. Dodaj wpis w `src/data/recordings.ts`: `'phoneme:m': 'nagrania/m.mp3'`.

Klucz to `rodzaj:tekst` małymi literami; rodzaje: `phoneme`, `syllable`, `word`, `sentence`. Nagranie ma pierwszeństwo, a jego błąd powoduje powrót do syntezy.
