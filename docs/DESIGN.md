# Wygląd

Spokojna książeczka. Na każdym ekranie jest kot w kolorze wybranym przez dziecko.

- **Koty:** 20 wersji w `src/components/ui/Cat.tsx`, różnią się sierścią, wzorem lub dodatkiem. Nowy kot wymaga wpisu w `CatColor`, `CAT_COLOR_SET` i `looks`.
- **Kolory:** zmienne w `src/index.css`. Zielonomorskie tło, jasne karty, bursztyn tylko dla gwiazdek i podpowiedzi. Nie wpisuj kolorów w komponentach (wyjątek: rysunki SVG).
- **Sylaby:** sąsiednie sylaby mają na przemian dwa odcienie (`syl-a`, `syl-b`).
- **Pismo:** Andika, krój do nauki czytania, dołączony lokalnie.
- **Kafelki:** co najmniej 56 px, zwykle 72 px lub więcej.
- **Układ:** w pionie polecenie nad odpowiedziami, w poziomie obok siebie.
- **Ruch:** krótki i miękki. `prefers-reduced-motion` wyłącza animacje globalnie.
- **Informacja nie tylko kolorem:** podpowiedź ma też obrys i ruch, a stan wyboru `aria-pressed`.
