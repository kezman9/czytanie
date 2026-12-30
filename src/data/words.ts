import type { Tier, Word, WordCategory } from '../types'

type Entry = readonly [syllables: string, emoji: string]
const w = (syllables: string, emoji: string): Entry => [syllables, emoji]

/** Poziom 1: wszystkie sylaby otwarte, bez dwuznaków. */
const open: readonly Entry[] = [
  w('ma-ma', '👩'), w('ta-ta', '👨'), w('wo-da', '💧'), w('ry-ba', '🐟'), w('ża-ba', '🐸'),
  w('so-wa', '🦉'), w('ko-za', '🐐'), w('no-ga', '🦵'), w('lo-dy', '🍦'), w('sa-ła-ta', '🥬'),
  w('ko-ło', '⭕'), w('lu-pa', '🔍'), w('ku-ra', '🐔'), w('ka-wa', '☕'), w('ko-ro-na', '👑'),
  w('ra-kie-ta', '🚀'), w('ży-ra-fa', '🦒'), w('pa-pu-ga', '🦜'), w('ka-na-pa', '🛋️'), w('gó-ra', '⛰️'),
  w('nu-ty', '🎵'), w('zu-pa', '🍲'), w('la-ma', '🦙'), w('o-ko', '👁️'), w('au-to', '🚗'),
  w('ki-no', '🎬'), w('ga-ze-ta', '📰'), w('cy-try-na', '🍋'), w('ma-pa', '🗺️'), w('ra-ma', '🖼️'),
  w('bu-ty', '👟'), w('wa-ga', '⚖️'), w('lo-ko-mo-ty-wa', '🚂'), w('zi-ma', '⛄'), w('la-to', '🏖️'),
  w('sy-re-na', '🧜‍♀️'), w('ce-bu-la', '🧅'), w('pa-pry-ka', '🌶️'), w('tra-wa', '🌱'), w('ró-ża', '🌹'),
  w('ze-bra', '🦓'), w('ki-wi', '🥝'), w('a-wo-ka-do', '🥑'), w('ko-a-la', '🐨'), w('gi-ta-ra', '🎸'),
  w('le-ki', '💊'), w('mle-ko', '🥛'), w('kro-wa', '🐄'), w('rę-ka', '✋'), w('ma-sło', '🧈'),
]

/** Poziom 2: krótkie i dwusylabowe wyrazy z sylabą zamkniętą lub zbiegiem spółgłosek. */
const simple: readonly Entry[] = [
  w('kot', '🐱'), w('pies', '🐶'), w('dom', '🏠'), w('las', '🌲'), w('lis', '🦊'),
  w('nos', '👃'), w('lew', '🦁'), w('miś', '🧸'), w('jeż', '🦔'), w('wąż', '🐍'),
  w('słoń', '🐘'), w('koń', '🐴'), w('krab', '🦀'), w('ser', '🧀'), w('sok', '🧃'),
  w('liść', '🍁'), w('kwiat', '🌸'), w('mur', '🧱'), w('król', '🤴'), w('smok', '🐉'),
  w('śnieg', '❄️'), w('ząb', '🦷'), w('tort', '🎂'), w('list', '✉️'), w('byk', '🐂'),
  w('żółw', '🐢'), w('ptak', '🐦'), w('paw', '🦚'), w('wilk', '🐺'), w('in-dyk', '🦃'),
  w('ko-gut', '🐓'), w('ba-nan', '🍌'), w('po-mi-dor', '🍅'), w('o-gó-rek', '🥒'), w('ro-wer', '🚲'),
  w('ro-bot', '🤖'), w('sa-mo-lot', '✈️'), w('ba-lon', '🎈'), w('sta-tek', '🚢'), w('au-to-bus', '🚌'),
  w('trak-tor', '🚜'), w('her-ba-ta', '🍵'), w('piz-za', '🍕'), w('pił-ka', '⚽'), w('lam-pa', '💡'),
  w('książ-ka', '📖'), w('te-le-fon', '📞'), w('ze-gar', '⏰'), w('jabł-ko', '🍎'), w('ar-buz', '🍉'),
  w('a-na-nas', '🍍'), w('wi-no-gro-na', '🍇'), w('trus-kaw-ka', '🍓'), w('ziem-niak', '🥔'), w('li-zak', '🍭'),
  w('ciast-ko', '🍪'), w('cu-kie-rek', '🍬'), w('jaj-ko', '🥚'), w('miód', '🍯'), w('ow-ca', '🐑'),
  w('świ-nia', '🐷'), w('kró-lik', '🐰'), w('mał-pa', '🐒'), w('ty-grys', '🐯'), w('go-ryl', '🦍'),
  w('pan-da', '🐼'), w('wiel-błąd', '🐫'), w('del-fin', '🐬'), w('re-kin', '🦈'), w('mo-tyl', '🦋'),
  w('mrów-ka', '🐜'), w('bie-dron-ka', '🐞'), w('śli-mak', '🐌'), w('pa-jąk', '🕷️'), w('kro-ko-dyl', '🐊'),
  w('pin-gwin', '🐧'), w('słoń-ce', '☀️'), w('pa-ra-sol', '☂️'), w('o-gień', '🔥'), w('gwiaz-da', '⭐'),
  w('księ-życ', '🌙'), w('kak-tus', '🌵'), w('za-mek', '🏰'), w('na-miot', '⛺'), w('la-tar-ka', '🔦'),
  w('ple-cak', '🎒'), w('o-łó-wek', '✏️'), w('pre-zent', '🎁'), w('bę-ben', '🥁'), w('me-dal', '🏅'),
  w('skar-pet-ki', '🧦'), w('o-ku-la-ry', '👓'), w('su-kien-ka', '👗'), w('spod-nie', '👖'), w('san-ki', '🛷'),
  w('nar-ty', '🎿'), w('ka-ret-ka', '🚑'), w('ser-ce', '❤️'), w('pal-ma', '🌴'), w('wie-lo-ryb', '🐳'),
  w('he-li-kop-ter', '🚁'), w('jed-no-ro-żec', '🦄'),
]

/** Poziom 3: co najmniej jeden dwuznak. */
const digraphs: readonly Entry[] = [
  w('kacz-ka', '🦆'), w('grusz-ka', '🍐'), w('mar-chew-ka', '🥕'), w('ku-ku-ry-dza', '🌽'), w('pą-czek', '🍩'),
  w('chleb', '🍞'), w('o-rzeł', '🦅'), w('chmu-ra', '☁️'), w('tę-cza', '🌈'), w('czap-ka', '🧢'),
  w('klucz', '🔑'), w('u-cho', '👂'), w('mysz', '🐭'), w('szop', '🦝'), w('pszczo-ła', '🐝'),
  w('grzyb', '🍄'), w('deszcz', '🌧️'), w('drze-wo', '🌳'), w('krze-sło', '🪑'), w('ko-szyk', '🧺'),
  w('sza-lik', '🧣'), w('cze-ko-la-da', '🍫'), w('brzos-kwi-nia', '🍑'), w('kur-czę', '🐥'), w('dzik', '🐗'),
  w('dzwo-nek', '🔔'), w('dziec-ko', '👶'), w('dziew-czyn-ka', '👧'), w('chło-piec', '👦'), w('rze-ka', '🏞️'),
  w('mo-rze', '🌊'), w('jasz-czur-ka', '🦎'), w('nie-to-perz', '🦇'), w('szczur', '🐀'), w('musz-la', '🐚'),
  w('czos-nek', '🧄'), w('o-rzech', '🥜'), w('duch', '👻'), w('cza-row-ni-ca', '🧙‍♀️'), w('no-życz-ki', '✂️'),
  w('szpi-tal', '🏥'), w('ka-pe-lusz', '🎩'), w('dźwig', '🏗️'), w('ze-szyt', '📓'), w('kosz', '🗑️'),
  w('miecz', '🗡️'), w('ta-lerz', '🍽️'), w('tar-cza', '🎯'), w('pu-char', '🏆'),
]

const toWords = (entries: readonly Entry[], level: Tier, category: WordCategory): Word[] =>
  entries.map(([text, hintEmojiOrSvg]) => {
    const syllables = text.split('-')
    const word = syllables.join('')
    return { id: `word-${word}`, word, syllables, level, category, hasDigraphs: level === 3, hintEmojiOrSvg }
  })

export const words: readonly Word[] = [
  ...toWords(open, 1, 'sylaby-otwarte'),
  ...toWords(simple, 2, 'dwusylabowe-i-krotkie'),
  ...toWords(digraphs, 3, 'dwuznaki'),
]
