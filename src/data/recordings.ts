/**
 * Własne nagrania, które mają pierwszeństwo przed syntezą.
 * Klucz `rodzaj:tekst`, wartość to ścieżka w folderze `public`, np.
 *   'phoneme:m': 'nagrania/m.mp3',
 *   'syllable:ma': 'nagrania/ma.mp3',
 */
export const recordings: Readonly<Record<string, string>> = {}
