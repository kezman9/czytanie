import { useEffect } from 'react'
import { HomeScreen } from './components/screens/HomeScreen'
import { LevelScreen } from './components/screens/LevelScreen'
import { ProfileScreen } from './components/screens/ProfileScreen'
import { RoundScreen } from './components/screens/RoundScreen'
import { SettingsScreen } from './components/screens/SettingsScreen'
import { StickersScreen } from './components/screens/StickersScreen'
import { SilentSpeechBubble } from './components/ui/SilentSpeechBubble'
import { AppProvider, parseStep, SpeechProvider, useApp, useRoute, useSpeech, useTheme } from './hooks'

function Screens() {
  const { data, profile } = useApp()
  const { cancel } = useSpeech()
  const route = useRoute()
  const path = route.join('/')
  useTheme(data.device.theme)
  useEffect(() => {
    window.scrollTo?.(0, 0)
    return cancel
  }, [path, cancel])

  if (!profile) return <ProfileScreen />
  const [screen, first, second] = route
  if (screen === 'gra') {
    const step = parseStep(first, second)
    if (step) return <RoundScreen key={`${profile.id}-${path}`} step={step} />
  }
  if (screen === 'poziom' && ['1', '2', '3', '4'].includes(first ?? '')) return <LevelScreen levelId={Number(first)} />
  if (screen === 'naklejki') return <StickersScreen />
  if (screen === 'ustawienia') return <SettingsScreen key={profile.id} />
  return <HomeScreen />
}

export function App() {
  return (
    <AppProvider>
      <SpeechProvider>
        <Screens />
        <SilentSpeechBubble />
      </SpeechProvider>
    </AppProvider>
  )
}
