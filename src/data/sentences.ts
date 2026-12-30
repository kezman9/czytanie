import type { Sentence } from '../types'

type Entry = readonly [text: string, emoji: string, ...alternatives: string[]]
const s = (...entry: Entry): Entry => entry

/** Poziom 1: bez dwuznaków. */
const simple: readonly Entry[] = [
  s('A-la ma ko-ta', '👧🐱', 'kota ma Ala'),
  s('to jest las', '🌲'),
  s('to jest mój dom', '🏠'),
  s('to jest mo-ja ma-ma', '👩'),
  s('to jest du-ży słoń', '🐘'),
  s('kot pi-je mle-ko', '🐱🥛', 'mleko pije kot'),
  s('pies ma bu-dę', '🐶🏠', 'budę ma pies'),
  s('ma-ma ma ka-wę', '👩☕', 'kawę ma mama'),
  s('ta-ta je zu-pę', '👨🍲', 'zupę je tata'),
  s('lis jest w le-sie', '🦊🌲', 'w lesie jest lis'),
  s('ża-ba jest zie-lo-na', '🐸', 'zielona jest żaba'),
  s('kro-wa je tra-wę', '🐄🌱', 'trawę je krowa'),
  s('O-la ma ro-wer', '👧🚲', 'rower ma Ola'),
  s('sa-mo-lot le-ci wy-so-ko', '✈️', 'wysoko leci samolot', 'samolot wysoko leci'),
  s('ma-ły kot śpi', '🐱💤', 'śpi mały kot'),
  s('pa-pu-ga ma pió-ra', '🦜', 'pióra ma papuga'),
  s('ży-ra-fa jest wy-so-ka', '🦒', 'wysoka jest żyrafa'),
  s('lu-bię lo-dy i so-ki', '🍦🧃', 'lubię soki i lody', 'lody i soki lubię', 'soki i lody lubię'),
  s('mam no-we bu-ty', '👟', 'nowe buty mam', 'buty mam nowe', 'mam buty nowe'),
  s('ta-ta na-pra-wia au-to', '👨🚗', 'auto naprawia tata', 'tata auto naprawia'),
  s('zi-mą pa-da śnieg', '⛄❄️', 'śnieg pada zimą', 'zimą śnieg pada', 'pada śnieg zimą', 'pada zimą śnieg'),
  s('ku-ra ma jaj-ko', '🐔🥚', 'jajko ma kura'),
  s('słoń-ce moc-no świe-ci', '☀️', 'słońce świeci mocno', 'mocno świeci słońce', 'świeci mocno słońce'),
  s('ba-lon le-ci do gó-ry', '🎈', 'do góry leci balon', 'balon do góry leci'),
  s('kot ma dłu-gi o-gon', '🐈', 'długi ogon ma kot'),
  s('I-ga ry-su-je dom', '👧✏️', 'dom rysuje Iga'),
  s('mrów-ka jest ma-ła', '🐜', 'mała jest mrówka'),
  s('A-dam gra w pił-kę', '👦⚽', 'w piłkę gra Adam', 'Adam w piłkę gra'),
  s('ma-ma ku-pi-ła ba-na-ny', '👩🍌', 'banany kupiła mama', 'mama banany kupiła'),
  s('smok ma wiel-ki za-mek', '🐉🏰', 'wielki zamek ma smok'),
  s('tu roś-nie ró-ża', '🌹', 'róża rośnie tu', 'róża tu rośnie', 'tu róża rośnie', 'rośnie tu róża'),
  s('ma-my a-na-nas i ki-wi', '🍍🥝', 'mamy kiwi i ananas', 'ananas i kiwi mamy', 'kiwi i ananas mamy'),
  s('pin-gwin lu-bi śnieg', '🐧❄️', 'śnieg lubi pingwin'),
  s('no-cą wi-dać gwiaz-dy', '🌙⭐', 'gwiazdy widać nocą', 'nocą gwiazdy widać', 'widać nocą gwiazdy', 'widać gwiazdy nocą'),
]

/** Poziom 2: co najmniej jeden dwuznak. */
const digraphs: readonly Entry[] = [
  s('ry-ba pły-wa w wo-dzie', '🐟💧', 'w wodzie pływa ryba', 'ryba w wodzie pływa'),
  s('kacz-ka pły-wa w rze-ce', '🦆🏞️', 'w rzece pływa kaczka', 'kaczka w rzece pływa'),
  s('mysz je ser', '🐭🧀', 'ser je mysz'),
  s('kot wi-dzi mysz', '🐱🐭', 'mysz widzi kot', 'kot mysz widzi'),
  s('pszczo-ła le-ci do u-la', '🐝', 'do ula leci pszczoła', 'pszczoła do ula leci'),
  s('pa-da du-ży deszcz', '🌧️', 'duży deszcz pada', 'pada deszcz duży'),
  s('dziec-ko ma czap-kę', '👶🧢', 'czapkę ma dziecko'),
  s('na nie-bie jest tę-cza', '🌈', 'tęcza jest na niebie', 'na niebie tęcza jest', 'jest tęcza na niebie', 'jest na niebie tęcza'),
  s('chmu-ra jest bia-ła', '☁️', 'biała jest chmura'),
  s('bab-cia pie-cze chleb', '👵🍞', 'chleb piecze babcia', 'babcia chleb piecze'),
  s('dzia-dek czy-ta ga-ze-tę', '👴📰', 'gazetę czyta dziadek', 'dziadek gazetę czyta'),
  s('w le-sie ros-ną grzy-by', '🌲🍄', 'grzyby rosną w lesie', 'w lesie grzyby rosną', 'grzyby w lesie rosną', 'rosną grzyby w lesie', 'rosną w lesie grzyby'),
  s('du-ży o-rzeł le-ci', '🦅', 'leci duży orzeł', 'orzeł leci duży'),
  s('lu-bię cze-ko-la-dę i pącz-ki', '🍫🍩', 'lubię pączki i czekoladę', 'czekoladę i pączki lubię', 'pączki i czekoladę lubię'),
  s('to jest mo-ja czap-ka', '🧢'),
  s('na drze-wie sie-dzi ptak', '🌳🐦', 'ptak siedzi na drzewie', 'na drzewie ptak siedzi', 'ptak na drzewie siedzi', 'siedzi ptak na drzewie', 'siedzi na drzewie ptak'),
  s('Szy-mon ma no-wy sza-lik', '👦🧣', 'nowy szalik ma Szymon', 'Szymon nowy szalik ma'),
  s('chło-piec je grusz-kę', '👦🍐', 'gruszkę je chłopiec', 'chłopiec gruszkę je'),
  s('dzik bie-ga po le-sie', '🐗🌲', 'po lesie biega dzik', 'dzik po lesie biega'),
  s('kró-lik je mar-chew-kę', '🐰🥕', 'marchewkę je królik', 'królik marchewkę je'),
  s('dzie-ci ba-wią się ra-zem', '👧👦', 'razem bawią się dzieci', 'dzieci razem bawią się', 'dzieci razem się bawią', 'dzieci się bawią razem', 'razem się bawią dzieci'),
  s('klucz jest w ko-szy-ku', '🔑🧺', 'w koszyku jest klucz', 'jest klucz w koszyku', 'klucz w koszyku jest'),
  s('nie-to-perz śpi w dzień', '🦇', 'w dzień śpi nietoperz', 'w dzień nietoperz śpi', 'nietoperz w dzień śpi'),
  s('dzwo-nek gło-śno dzwo-ni', '🔔', 'głośno dzwoni dzwonek', 'dzwonek dzwoni głośno', 'dzwoni głośno dzwonek', 'głośno dzwonek dzwoni'),
  s('czy-tam cie-ka-wą książ-kę', '📖', 'ciekawą książkę czytam', 'książkę ciekawą czytam', 'czytam książkę ciekawą'),
  s('ma-ma ku-pi-ła ku-ku-ry-dzę', '👩🌽', 'kukurydzę kupiła mama', 'mama kukurydzę kupiła'),
]

const toSentences = (entries: readonly Entry[], level: 1 | 2): Sentence[] =>
  entries.map(([text, hintEmojiOrSvg, ...alternatives]) => ({
    id: `sentence-${text.replaceAll('-', '').replaceAll(' ', '-')}`,
    words: text.split(' ').map((word) => {
      const syllables = word.split('-')
      return { text: syllables.join(''), syllables }
    }),
    alternativeOrders: alternatives.map((a) => a.split(' ')),
    level,
    hasDigraphs: level === 2,
    hintEmojiOrSvg,
  }))

export const sentences: readonly Sentence[] = [...toSentences(simple, 1), ...toSentences(digraphs, 2)]
