export type SpeechKind = 'phoneme' | 'syllable' | 'word' | 'sentence' | 'message'

export interface SpeechItem {
  kind: SpeechKind
  text: string
}

/** `missing`: przeglądarka zna głosy, ale żaden nie jest polski. */
export type VoiceStatus = 'loading' | 'ready' | 'missing' | 'unsupported'

export interface VoiceInfo {
  uri: string
  name: string
}
